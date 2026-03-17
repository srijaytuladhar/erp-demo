import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { TravelApprovalPlanService } from '../../../../service/travel-approval-plan.service';
import { UtilService } from '../../../../service/util.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectService } from '../../../../service/project.service';
import { ProjectDto } from '../../../../model/project-dto';
import { AssignMemberComponent } from '../../../common/assign-member/assign-member.component';
import { UsersService } from '../../../../service/users.service';

@Component({
  selector: 'app-edit-travel-approval-plan',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatIconModule,
    AssignMemberComponent
  ],
  templateUrl: './edit-travel-approval-plan.component.html',
  styleUrls: ['./edit-travel-approval-plan.component.css'],
  providers: [
    TravelApprovalPlanService,
    UtilService,
    provideNativeDateAdapter(),
    DialogUtilService,
    ProjectService,
    UsersService
  ],
})
export class EditTravelApprovalPlanComponent implements OnInit {

  travelApprovalPlanForm!: FormGroup;
  Id!: number;
  resendMode = false;
  projectList: ProjectDto[] = [];
  teamMembers: any[] = [];
  viewDto: any = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private travelApprovalPlanService: TravelApprovalPlanService,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private projectService: ProjectService,
    private usersService: UsersService
  ) { }

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;

    // Load all projects
    this.projectService.fetchAllActiveProject().subscribe(
      res => this.projectList = res,
      err => this.util.toastr(err.error?.message || 'Error fetching projects', true)
    );

    // Initialize form
    this.travelApprovalPlanForm = this.fb.group({
      id: [null],
      researchSite: ['', Validators.required],
      modeOfTransport: ['', Validators.required],
      accommodation: ['', Validators.required],
      typesOfTravel: ['', Validators.required],
      workPlan: ['', Validators.required],
      purpose: ['', Validators.required],
      inBudget: [null, Validators.required],
      shared: [null, Validators.required],
      selectedMemberNames: [null],
      assignedTeamMember: [null],
      remarks: [''],
      travel: this.fb.array([]),
      lodgin: this.fb.array([]),
      vehicleSection: this.fb.array([])
    });

    this.loadTeamMembers();

    // Load claim id
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.Id = +id;
        this.loadData(this.Id);
      }
    });
  }

  private loadTeamMembers(): void {
    this.usersService.fetchAllUsers('ACTIVE').subscribe({
      next: (res) => {
        this.teamMembers = res || [];
        this.mapSelectedMembers();
      },
      error: () => {
        this.teamMembers = [];
      }
    });
  }

  get travel() { return this.travelApprovalPlanForm.get('travel') as FormArray; }
  get lodgin() { return this.travelApprovalPlanForm.get('lodgin') as FormArray; }
  get vehicleSection() { return this.travelApprovalPlanForm.get('vehicleSection') as FormArray; }

  createTravelGroup(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budget: [item?.budget || ''],
      travelStartDate: [item?.travelStartDate ? new Date(item.travelStartDate) : null, Validators.required],
      travelEndDate: [item?.travelEndDate ? new Date(item.travelEndDate) : null, Validators.required],
      fromLocation: [item?.fromLocation || '', Validators.required],
      toLocation: [item?.toLocation || '', Validators.required],
      preferredTime: [item?.preferredTime || '', Validators.required]
    });
  }

  createLodginGroup(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      preferredHotel: [item?.preferredHotel || ''],
      budget: [item?.budget || ''],
      checkInDate: [item?.checkInDate ? new Date(item.checkInDate) : null, Validators.required],
      checkOutDate: [item?.checkOutDate ? new Date(item.checkOutDate) : null, Validators.required],
      location: [item?.location || '', Validators.required],
      noOfNights: [item?.noOfNights || '', Validators.required],
      details: [item?.details || '']
    });
  }

  createVehicleGroup(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budget: [item?.budget || ''],
      vehicleStartDate: [item?.vehicleStartDate ? new Date(item.vehicleStartDate) : null, Validators.required],
      vehicleEndDate: [item?.vehicleEndDate ? new Date(item.vehicleEndDate) : null, Validators.required],
      fromLocation: [item?.fromLocation || '', Validators.required],
      toLocation: [item?.toLocation || '', Validators.required],
      details: [item?.details || '']
    });
  }

  loadData(id: number) {
    this.travelApprovalPlanService.fetchById(id).subscribe(
      data => {
        this.viewDto = data; // store backend response

        this.travel.clear();
        data.travel?.forEach((t: any) => this.travel.push(this.createTravelGroup(t)));

        this.lodgin.clear();
        data.lodgin?.forEach((l: any) => this.lodgin.push(this.createLodginGroup(l)));

        this.vehicleSection.clear();
        data.vehicleSection?.forEach((v: any) => this.vehicleSection.push(this.createVehicleGroup(v)));

        this.travelApprovalPlanForm.patchValue({
          id: data.id,
          researchSite: data.researchSite,
          modeOfTransport: data.modeOfTransport,
          typesOfTravel: data.typesOfTravel,
          accommodation: data.accommodation,
          workPlan: data.workPlan,
          purpose: data.purpose,
          inBudget: data.inBudget,
          shared: data.shared,
          assignedTeamMember: data.assignedTeamMember,
          remarks: data.remarks
        });

        // Map selected member names to IDs for AssignMemberComponent
        this.mapSelectedMembers();
      },
      () => this.util.toastr("Error fetching travel approval details", true)
    );
  }

  private mapSelectedMembers(): void {
    if (!this.viewDto || !Array.isArray(this.teamMembers) || this.teamMembers.length === 0) return;

    const names: string[] = Array.isArray(this.viewDto.selectedMemberNames) ? this.viewDto.selectedMemberNames : [];

    const selectedIds: number[] = names
      .map(name => {
        if (!name) return null;
        const found = this.teamMembers.find(u => (u.fullName || '').toLowerCase() === (name || '').toLowerCase());
        return found ? Number(found.userid) : null;
      })
      .filter((id): id is number => id !== null);

    this.travelApprovalPlanForm.patchValue({
      selectedMemberNames: selectedIds
    });
  }

  addTravel() { this.travel.push(this.createTravelGroup()); }
  removeTravel(index: number) { this.travel.removeAt(index); }
  addLodgin() { this.lodgin.push(this.createLodginGroup()); }
  removeLodgin(index: number) { this.lodgin.removeAt(index); }
  addVehicleSection() { this.vehicleSection.push(this.createVehicleGroup()); }
  removeVehicleSection(index: number) { this.vehicleSection.removeAt(index); }

  submit(): void {
    if (!this.travelApprovalPlanForm.valid) {
      this.util.toastr("Please fill all required fields", true);
      return;
    }


    if (this.resendMode || history.state.extendReason) {
      this.dialogUtilService.openSignatureDialog(this.travelApprovalPlanForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {
          if (!selectedSignature) return;
          const payload = this.preparePayload();
          payload.resendMode = true;
          if (history.state.extendReason) {
            payload.extendReason = history.state.extendReason;
          }

          console.log('Payload sent to backend (resend):', JSON.stringify(payload, null, 2));

          this.travelApprovalPlanService.updateTravelPlan(payload).subscribe(
            () => {
              this.util.toastr("Travel approval resent successfully", false);
              this.router.navigate(['/home/travel-approval-plan']);
            },
            () => this.util.toastr("Error resending travel approval", true)
          );
        });
      return;
    }
    const payload = this.preparePayload();
    payload.resendMode = false;

    console.log('Payload sent to backend (update):', JSON.stringify(payload, null, 2));

    this.travelApprovalPlanService.updateTravelPlan(payload).subscribe(
      () => {
        this.util.toastr("Travel approval updated successfully", false);
        this.router.navigate(['/home/travel-approval-plan']);
      },
      () => this.util.toastr("Error updating travel approval", true)
    );
  }

  private preparePayload() {
    const payload = { ...this.travelApprovalPlanForm.value };

    if (payload.travel) {
      payload.travel = payload.travel.map((t: any) => ({
        ...t,
        travelStartDate: t.travelStartDate ? new Date(t.travelStartDate) : null,
        travelEndDate: t.travelEndDate ? new Date(t.travelEndDate) : null
      }));
    }
    if (payload.lodgin) {
      payload.lodgin = payload.lodgin.map((l: any) => ({
        ...l,
        checkInDate: l.checkInDate ? new Date(l.checkInDate) : null,
        checkOutDate: l.checkOutDate ? new Date(l.checkOutDate) : null
      }));
    }
    if (payload.vehicleSection) {
      payload.vehicleSection = payload.vehicleSection.map((v: any) => ({
        ...v,
        vehicleStartDate: v.vehicleStartDate ? new Date(v.vehicleStartDate) : null,
        vehicleEndDate: v.vehicleEndDate ? new Date(v.vehicleEndDate) : null
      }));
    }

    if (!Array.isArray(payload.selectedMemberNames)) payload.selectedMemberNames = [];

    return payload;
  }

  goBack(): void {
    this.router.navigate(['/home/travel-approval-plan']);
  }
}
