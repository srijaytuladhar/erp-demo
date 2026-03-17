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
import { UtilService } from '../../../../service/util.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { LocalTransportFareClaimService } from '../../../../service/local-transport-fare-claim.service';
import { AmountUtilService } from '../../../utils/amount-utils/amount-util.service';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import { AssignMemberComponent } from '../../../common/assign-member/assign-member.component';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { UsersService } from '../../../../service/users.service';

@Component({
  selector: 'app-edit-local-transport-fare-claim',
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
    ProjectsComponent,
    AssignMemberComponent,
    MatCard,
    MatCardTitle,
    MatCardHeader,
    MatCardContent,
    MatCheckbox
  ],
  templateUrl: './edit-local-transport-fare-claim.component.html',
  styleUrls: ['./edit-local-transport-fare-claim.component.css'],
  providers: [
    LocalTransportFareClaimService,
    UtilService,
    AmountUtilService,
    provideNativeDateAdapter(),
    DialogUtilService,
    UsersService
  ]
})
export class EditLocalTransportFareClaimComponent implements OnInit {

  localTransportFareClaimForm!: FormGroup;
  claimId!: number;
  resendMode = false;
  teamMembers: any[] = [];
  viewDto: any = null;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private localTransportFareClaimService: LocalTransportFareClaimService,
    private util: UtilService,
    private amountUtil: AmountUtilService,
    private dialogUtilService: DialogUtilService,
    private usersService: UsersService
  ) {}

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;

    this.localTransportFareClaimForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      selectedMember: [[]],
      vehicleNo: [''],
      purposeOfVisit: [''],
      projectName: [''],
      personalVehicle: [false],
      personalVehicleTrips: this.fb.array([]),
      perTransfers: this.fb.array([]),
      remarks: [''],
      assignedTeamMember: [null]
    });

    this.loadTeamMembers();

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.claimId = +id;
        this.loadClaim(this.claimId);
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

  get personalVehicleTrips(): FormArray {
    return this.localTransportFareClaimForm.get('personalVehicleTrips') as FormArray;
  }

  get perTransfers(): FormArray {
    return this.localTransportFareClaimForm.get('perTransfers') as FormArray;
  }

  createPvTrip(tripData: any = null): FormGroup {
    return this.fb.group({
      id: [tripData?.id ?? null],
      pvDate: [tripData?.pvDate || ''],
      inTime: [tripData?.inTime || ''],
      outTime: [tripData?.outTime || ''],
      from: [tripData?.from || ''],
      to: [tripData?.to || ''],
      wheelers: [tripData?.wheelers || '2'],
      startKms: [tripData?.startKms || 0],
      endKms: [tripData?.endKms || 0],
      distanceTravelled: [tripData?.distanceTravelled || 0],
      totalAmountForTravelTwo: [tripData?.totalAmountForTravelTwo || 0],
      totalAmountForTravelFour: [tripData?.totalAmountForTravelFour || 0]
    });
  }

  createPerTransfer(pdData: any = null): FormGroup {
    return this.fb.group({
      id: [pdData?.id ?? null],
      date: [pdData?.date || ''],
      fromLocation: [pdData?.fromLocation || ''],
      toLocation: [pdData?.toLocation || ''],
      amount: [pdData?.amount || 0],
      remarks: [pdData?.remarks || '']
    });
  }

  addPvTrip(tripData?: any) { this.personalVehicleTrips.push(this.createPvTrip(tripData)); }
  removePvTrip(index: number) { this.personalVehicleTrips.removeAt(index); }
  addperTransfers(pdData?: any) { this.perTransfers.push(this.createPerTransfer(pdData)); }
  removeperTransfers(index: number) { this.perTransfers.removeAt(index); }

  loadClaim(id: number): void {
    this.localTransportFareClaimService.fetchById(id).subscribe({
      next: (res) => {
        this.viewDto = res;
        this.localTransportFareClaimForm.patchValue({
          id: res.id,
          name: res.name,
          vehicleNo: res.vehicleNo,
          purposeOfVisit: res.purposeOfVisit,
          projectName: res.projectName,
          personalVehicle: res.personalVehicle,
          remarks: res.remarks,
          assignedTeamMember: res.assignedTeamMember ?? null
        });

        this.personalVehicleTrips.clear();
        this.perTransfers.clear();

        if (res.personalVehicleTrips?.length) {
          res.personalVehicleTrips.forEach((trip: any) => this.addPvTrip(trip));
        }

        if (res.perTransfers?.length) {
          res.perTransfers.forEach((pd: any) => this.addperTransfers(pd));
        }

        this.mapSelectedMembers();
      },
      error: () => this.util.toastr('Error fetching claim details', true)
    });
  }

  private mapSelectedMembers(): void {
    if (!this.viewDto || !Array.isArray(this.teamMembers) || this.teamMembers.length === 0) {
      return;
    }

    const names: string[] = Array.isArray(this.viewDto.selectedMemberNames) ? this.viewDto.selectedMemberNames : [];

    const selectedIds: number[] = names
      .map(name => {
        if (!name) return null;
        const found = this.teamMembers.find(u => (u.fullName || '').toLowerCase() === (name || '').toLowerCase());
        return found ? Number(found.userid) : null;
      })
      .filter((id): id is number => id !== null);

    this.localTransportFareClaimForm.patchValue({
      selectedMember: selectedIds
    });
  }

  updateLocalTransportFareClaim(): void {
    if (!this.localTransportFareClaimForm.valid) {
      this.util.toastr('Please fill all required fields', true);
      return;
    }

    if (this.resendMode) {
      this.dialogUtilService
        .openSignatureDialog(this.localTransportFareClaimForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {
          if (!selectedSignature) return;

          const payload = this.preparePayloadForSend();
          payload.resendMode = true;

          console.log('Payload sent to backend (resend):', JSON.stringify(payload, null, 2));

          this.localTransportFareClaimService.update(payload).subscribe(
            () => {
              this.util.toastr('Local Transport Fare Claim resent successfully!', false);
              this.router.navigate(['/home/local-transport-fare-claim']);
            },
            () => this.util.toastr('Error resending claim', true)
          );
        });
      return;
    }

    const payload = this.preparePayloadForSend();
    payload.resendMode = false;

    console.log('Payload sent to backend (update):', JSON.stringify(payload, null, 2));

    this.localTransportFareClaimService.update(payload).subscribe(
      () => {
        this.util.toastr('Local Transport Fare Claim updated successfully!', false);
        this.router.navigate(['/home/local-transport-fare-claim']);
      },
      () => this.util.toastr('Error updating claim', true)
    );
  }

  private preparePayloadForSend(): any {
    const payload = this.localTransportFareClaimForm.value;

    if (payload.personalVehicleTrips && Array.isArray(payload.personalVehicleTrips)) {
      payload.personalVehicleTrips = payload.personalVehicleTrips.map((trip: any) => ({
        id: trip.id ?? null,
        pvDate: trip.pvDate,
        inTime: trip.inTime,
        outTime: trip.outTime,
        from: trip.from,
        to: trip.to,
        wheelers: trip.wheelers,
        startKms: Number(trip.startKms || 0),
        endKms: Number(trip.endKms || 0),
        distanceTravelled: Number(trip.distanceTravelled || 0),
        totalAmountForTravelTwo: Number(trip.totalAmountForTravelTwo || 0),
        totalAmountForTravelFour: Number(trip.totalAmountForTravelFour || 0)
      }));
    }

    if (payload.perTransfers && Array.isArray(payload.perTransfers)) {
      payload.perTransfers = payload.perTransfers.map((transfer: any) => ({
        id: transfer.id ?? null,
        date: transfer.date,
        fromLocation: transfer.fromLocation,
        toLocation: transfer.toLocation,
        amount: Number(transfer.amount || 0),
        remarks: transfer.remarks || ''
      }));
    }

    if (!Array.isArray(payload.selectedMember)) payload.selectedMember = [];

    return payload;
  }


  onPvKmChange(index: number): void {
    const pv = this.personalVehicleTrips.at(index);
    const start = Number(pv.get('startKms')?.value || 0);
    const end = Number(pv.get('endKms')?.value || 0);
    const distance = end - start;
    pv.patchValue({ distanceTravelled: distance >= 0 ? distance : -1 });

    if (distance >= 0) {
      const rateTwo = 15;
      const rateFour = 25;
      pv.patchValue({
        totalAmountForTravelTwo: distance * rateTwo,
        totalAmountForTravelFour: distance * rateFour
      });
    }
  }

  onPvRadioChange(index: number): void { this.onPvKmChange(index); }

  clearZeroOnFocus(control: any): void { if (control?.value === 0) control.setValue(null); }

  goBack(): void { this.router.navigate(['/home/local-transport-fare-claim']); }
}
