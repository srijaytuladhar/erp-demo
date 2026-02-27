import { Component, Input } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { TravelApprovalPlanDto } from '../../../../model/travel-approval-plan-dto';
import { TravelApprovalPlanService } from '../../../../service/travel-approval-plan.service';
import { DummyData } from '../../../../config/dummy-data';
import { AssignMemberComponent } from '../../../common/assign-member/assign-member.component';
import { MatDialog } from '@angular/material/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { UserProfileService } from '../../../../service/user-profile.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatCheckbox } from '@angular/material/checkbox';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { ProjectDto } from '../../../../model/project-dto';
import { ProjectService } from '../../../../service/project.service';
import { Subscription } from 'rxjs';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-request-travel-approval-plan',
  imports: [MatIconModule, MatTooltipModule, AssignMemberComponent, CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIcon],
  templateUrl: './request-travel-approval-plan.component.html',
  styleUrl: './request-travel-approval-plan.component.css',
  providers: [provideNativeDateAdapter(), ProjectService, TravelApprovalPlanService, UtilService, UserProfileService, DialogUtilService]
})
export class RequestTravelApprovalPlanComponent {
  travelApprovalPlanForm: FormGroup;
  projectList: ProjectDto[] = [];

  private formChangesSubscription!: Subscription;
  private readonly STORAGE_KEY = 'travelApprovalPlanDraft';

  @Input() multiple: boolean = false;
  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private dialog: MatDialog,
    private overlay: Overlay,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService: TravelApprovalPlanService,
    private projectService: ProjectService
  ) { }

  ngOnInit(): void {
    this.travelApprovalPlanForm = this.fb.group({
      researchSite: ['', null],
      modeOfTransport: ['', null],
      typesOfTravel: ['', null],
      accommodation: ['', null],
      workPlan: ['', Validators.required],
      purpose: ['', Validators.required],
      inBudget: [null, Validators.required],
      shared: [null, Validators.required],
      selectedMember: [null],
      sharedVehicleMembers: [null],
      // travelStartDate:[null, Validators.required],
      // travelEndDate:[null, Validators.required],
      // lodgingStartDate:[null, Validators.required],
      // lodgingEndDate:[null, Validators.required],
      // numberOfNightOrDay:[null,Validators.required],
      // vehicle:[null,null],
      // vehicleStartDate:[null],
      // vehicleEndDate:[null],
      // fromLocation:[null,Validators.required],
      // toLocation:[null,Validators.required],
      travel: this.fb.array([]),
      lodgin: this.fb.array([]),
      vehicleSection: this.fb.array([]),
      assignedTeamMember: [null],
      remarks: ['', null]
    }, { validators: this.dateRangeValidator });

    this.projectService.fetchAllActiveProject().subscribe(
      res => {
        this.projectList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );

    const savedDraft = localStorage.getItem(this.STORAGE_KEY);
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);

        // Recreate FormArray items before patching
        if (draft.travel?.length) {
          draft.travel.forEach(() => this.addTravel());
        }
        if (draft.lodgin?.length) {
          draft.lodgin.forEach(() => this.addLodgin());
        }
        if (draft.vehicleSection?.length) {
          draft.vehicleSection.forEach(() => this.addVehicleSection());
        }

        // Now patch
        this.travelApprovalPlanForm.patchValue(draft);
        if (this.checkIfFormHasData()) {
          this.util.toastr('Draft loaded for Travel Approval Plan!', false);
        }
      } catch (e) {
        console.warn('Invalid draft data:', e);
      }
    }

    // Watch form changes and save
    this.formChangesSubscription = this.travelApprovalPlanForm.valueChanges.subscribe(value => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(value));
    });
  }

  get lodgin() { return this.travelApprovalPlanForm.get('lodgin') as FormArray; }
  get vehicleSection() { return this.travelApprovalPlanForm.get('vehicleSection') as FormArray; }


  dateRangeValidator(formGroup: AbstractControl): ValidationErrors | null {
    const travelArray = formGroup.get('travel') as FormArray;
    const lodginArray = formGroup.get('lodgin') as FormArray;
    const vehicleArray = formGroup.get('vehicleSection') as FormArray;

    if (!travelArray || !lodginArray || !vehicleArray) return null;

    const clearErrors = (control: AbstractControl | null) => {
      if (control && control.errors) {
        control.setErrors(null);
      }
    };

    for (let i = 0; i < travelArray.length; i++) {
      const group = travelArray.at(i) as FormGroup;
      const startControl = group.get('travelStartDate');
      const endControl = group.get('travelEndDate');

      const start = startControl?.value ? new Date(startControl.value) : null;
      const end = endControl?.value ? new Date(endControl.value) : null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      clearErrors(startControl);
      clearErrors(endControl);

      if (start && start < today) {
        startControl?.setErrors({ pastDate: true });
      }

      if (start && end) {
        if (start > end) {
          endControl?.setErrors({ endBeforeStart: true });
        }
      }
    }

    for (let i = 0; i < lodginArray.length; i++) {
      const group = lodginArray.at(i) as FormGroup;
      const startControl = group.get('lodginStartDate');
      const endControl = group.get('lodginEndDate');

      const start = startControl?.value ? new Date(startControl.value) : null;
      const end = endControl?.value ? new Date(endControl.value) : null;

      clearErrors(startControl);
      clearErrors(endControl);

      if (start && end) {
        let withinTravelRange = false;

        for (let j = 0; j < travelArray.length; j++) {
          const travelGroup = travelArray.at(j) as FormGroup;
          const travelStart = travelGroup.get('travelStartDate')?.value ? new Date(travelGroup.get('travelStartDate')?.value) : null;
          const travelEnd = travelGroup.get('travelEndDate')?.value ? new Date(travelGroup.get('travelEndDate')?.value) : null;

          if (travelStart && travelEnd) {
            if (start >= travelStart && end <= travelEnd) {
              withinTravelRange = true;
              break;
            }
          }
        }

        if (!withinTravelRange) {
          startControl?.setErrors({ outOfTravelRange: true });
        }

        if (start > end) {
          endControl?.setErrors({ endBeforeStart: true });
        }
      }
    }

    for (let i = 0; i < vehicleArray.length; i++) {
      const group = vehicleArray.at(i) as FormGroup;
      const startControl = group.get('vehicleSectionStartDate');
      const endControl = group.get('vehicleSectionEndDate');

      const start = startControl?.value ? new Date(startControl.value) : null;
      const end = endControl?.value ? new Date(endControl.value) : null;

      // Clear previous errors
      clearErrors(startControl);
      clearErrors(endControl);

      if (start && end) {
        let withinTravelRange = false;

        for (let j = 0; j < travelArray.length; j++) {
          const travelGroup = travelArray.at(j) as FormGroup;
          const travelStart = travelGroup.get('travelStartDate')?.value ? new Date(travelGroup.get('travelStartDate')?.value) : null;
          const travelEnd = travelGroup.get('travelEndDate')?.value ? new Date(travelGroup.get('travelEndDate')?.value) : null;

          if (travelStart && travelEnd) {
            if (start >= travelStart && end <= travelEnd) {
              withinTravelRange = true;
              break;
            }
          }
        }

        if (!withinTravelRange) {
          startControl?.setErrors({ outOfTravelRange: true });
        }

        if (start > end) {
          endControl?.setErrors({ endBeforeStart: true });
        }
      }
    }

    return null;
  }

  saveRequestTravelForm(): void {
    if (this.travelApprovalPlanForm.valid) {
      this.dialogUtilService.openSignatureDialog(this.travelApprovalPlanForm, 'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const newItem: TravelApprovalPlanDto = this.travelApprovalPlanForm.value;
          this.travelApprovalPlanService.createTravelPlan(newItem).subscribe(
            res => {
              this.util.toastr(res.message, false);
              this.travelApprovalPlanForm.reset();
              this.goBack();
            }, err => {
              this.util.toastr(err.error.message, true);
            }
          )
        }
      })
    }
  }

  goBack() {
    this.router.navigate(['/home/travel-approval-plan']);
  }

  clearDraft() {
    localStorage.removeItem(this.STORAGE_KEY);
    this.travelApprovalPlanForm.reset();
    this.util.toastr('Form reset successful', false);
  }

  checkIfFormHasData(): boolean {
    const formValue = this.travelApprovalPlanForm.value;
    return this.hasAnyValue(formValue);
  }

  hasAnyValue(obj: any): boolean {
    if (obj === null || obj === undefined) return false;

    if (typeof obj !== 'object') {
      // For primitive values (string, number, boolean)
      return obj !== '' && obj !== null && obj !== undefined;
    }

    if (Array.isArray(obj)) {
      return obj.some(item => this.hasAnyValue(item));
    }

    // For objects (FormGroup values)
    return Object.values(obj).some(value => this.hasAnyValue(value));
  }

  getProfileImage(base64: string): string {
    let image = '';
    if (base64 !== null && base64 !== undefined && base64 !== '') {
      image = base64;
    } else {
      image = DummyData.USER;
    }
    return image;
  }

  get travel() { return this.travelApprovalPlanForm.get('travel') as FormArray; }

  addTravel() {
    this.travel.push(this.fb.group({
      projectName: ['', Validators.required],
      budget: ['', null],
      travelStartDate: [null, Validators.required],
      travelEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      preferredTime: ['', Validators.required]
    }));
  }


  removeTravel(index: number): void {
    this.travel.removeAt(index);
  }

  addLodgin() {
    this.lodgin.push(this.fb.group({
      projectName: ['', Validators.required],
      preferredHotel: ['', null],
      budget: ['', null],
      // lodginStartDate: [null, Validators.required],
      // lodginEndDate: [null, Validators.required],
      // fromLocation: ['', Validators.required],
      // toLocation: ['', Validators.required],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      location: ['', Validators.required],
      noOfNights: ['', Validators.required],
      details: [''],
    }));
  }

  removeLodgin(index: number): void {
    this.lodgin.removeAt(index);
  }

  addVehicleSection() {
    this.vehicleSection.push(this.fb.group({
      projectName: ['', Validators.required],
      budget: ['', null],
      vehicleStartDate: [null, Validators.required],
      vehicleEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      details: [''],
    }));
  }

  removeVehicleSection(index: number): void {
    this.vehicleSection.removeAt(index);
  }

  ngOnDestroy(): void {
    if (this.formChangesSubscription) {
      this.formChangesSubscription.unsubscribe();
    }
  }

}
