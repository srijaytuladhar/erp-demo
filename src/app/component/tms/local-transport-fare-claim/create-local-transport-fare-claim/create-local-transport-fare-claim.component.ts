import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { LocalTransportFareClaimService } from '../../../../service/local-transport-fare-claim.service';
import { LocalTransportFareClaimDto } from '../../../../model/local-transport-fare-claim-dto';
import { Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { UsersService } from '../../../../service/users.service';
import { AssignMemberComponent } from '../../../common/assign-member/assign-member.component';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import {MatCheckbox} from '@angular/material/checkbox';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-create-local-transport-fare-claim',
  imports: [AssignMemberComponent, ProjectsComponent, CommonModule, FormsModule, HttpClientModule, MatCheckboxModule, MatCheckbox, MatCardModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule],
  templateUrl: './create-local-transport-fare-claim.component.html',
  styleUrl: './create-local-transport-fare-claim.component.css',
  providers: [provideNativeDateAdapter(), LocalTransportFareClaimService, UtilService, UsersService, DialogUtilService]
})
export class CreateLocalTransportFareClaimComponent implements OnInit {
  localTransportFareClaimForm: FormGroup;
  teamMembers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private userService: UsersService,
    private dialogUtilService: DialogUtilService,
    private localTransportFareClaimServicecal: LocalTransportFareClaimService
  ) {}

  ngOnInit(): void {
    this.localTransportFareClaimForm = this.fb.group({
      name: ['', Validators.required],
      vehicleNo: [''],
      purposeOfVisit: ['', Validators.required],
      projectName: ['', Validators.required],
      selectedMember: [null],
      perTransfers: this.fb.array([]),
      personalVehicle: [false],
      personalVehicleTrips: this.fb.array([]),
      remarks: [''],
      assignedTeamMember:[null]
    });

    this.userService.fetchAllUsers('ACTIVE').subscribe(res => this.teamMembers = res);

    if (this.localTransportFareClaimForm.get('personalVehicle')?.value) {
      this.addPvTrip();
    } else {
      this.addperTransfers();
    }

    this.localTransportFareClaimForm.get('personalVehicle')?.valueChanges.subscribe(value => {
      if (value) {
        while (this.perTransfers.length) this.perTransfers.removeAt(0);

        if (this.personalVehicleTrips.length === 0) this.addPvTrip();

        this.personalVehicleTrips.controls.forEach(trip => {
          trip.get('pvDate')?.setValidators(Validators.required);
          trip.get('from')?.setValidators(Validators.required);
          trip.get('to')?.setValidators(Validators.required);
          trip.updateValueAndValidity();
        });
      } else {
        while (this.personalVehicleTrips.length) this.personalVehicleTrips.removeAt(0);

        if (this.perTransfers.length === 0) this.addperTransfers();

        this.perTransfers.controls.forEach(trip => {
          trip.get('date')?.setValidators(Validators.required);
          trip.get('fromLocation')?.setValidators(Validators.required);
          trip.get('toLocation')?.setValidators(Validators.required);
          trip.get('amount')?.setValidators(Validators.required);
          trip.updateValueAndValidity();
        });
      }
    });
  }
  get perTransfers(): FormArray {
    return this.localTransportFareClaimForm.get('perTransfers') as FormArray;
  }

  get personalVehicleTrips(): FormArray {
    return this.localTransportFareClaimForm.get('personalVehicleTrips') as FormArray;
  }

  addPvTrip(): void {
    this.personalVehicleTrips.push(this.fb.group({
      pvDate: ['', Validators.required],
      inTime: [''],
      outTime: [''],
      from: ['', Validators.required],
      to: ['', Validators.required],
      wheelers: ['2'],
      startKms: [0],
      endKms: [0],
      distanceTravelled: [0],
      totalAmountForTravelTwo: [0],
      totalAmountForTravelFour: [0]
    }));
  }

  removePvTrip(index: number): void {
    this.personalVehicleTrips.removeAt(index);
  }

  onPvKmChange(index: number): void {
    const trip = this.personalVehicleTrips.at(index);
    const start = trip.get('startKms')?.value || 0;
    const end = trip.get('endKms')?.value || 0;
    const distance = Number(end) - Number(start);
    trip.patchValue({
      distanceTravelled: distance,
      totalAmountForTravelTwo: 14 * distance,
      totalAmountForTravelFour: 55 * distance
    });
  }

  onPvRadioChange(index: number): void {
    const trip = this.personalVehicleTrips.at(index);
    const distance = Number(trip.get('endKms')?.value || 0) - Number(trip.get('startKms')?.value || 0);

    trip.patchValue({
      distanceTravelled: distance,
      totalAmountForTravelTwo: distance * 14,
      totalAmountForTravelFour: distance * 55
    });
  }


  addperTransfers(): void {
    this.perTransfers.push(this.fb.group({
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      amount: [0, Validators.required],
      date: ['', Validators.required],
      remarks: ['']
    }));
  }

  removeperTransfers(index: number): void {
    this.perTransfers.removeAt(index);
  }

  clearZeroOnFocus(control: AbstractControl | null) {
    if (control?.value === 0) control.setValue(null);
  }

  goBack(): void {
    this.router.navigate(['/home/local-transport-fare-claim']);
  }

  saveLocalTransportFareClaim(): void {
    if (this.localTransportFareClaimForm.valid) {
      this.dialogUtilService.openSignatureDialog(
        this.localTransportFareClaimForm, 'assignedTeamMember', false, null, false
      ).subscribe(selectedSignature => {
        if (selectedSignature) {
          const localTransportFareClaim: LocalTransportFareClaimDto = this.localTransportFareClaimForm.value;
          this.localTransportFareClaimServicecal.createLocalTransportFareClaim(localTransportFareClaim).subscribe(
            res => {
              this.util.toastr(res.message, false);
              this.localTransportFareClaimForm.reset();
              this.goBack();
            },
            err => this.util.toastr(err.error.message, true)
          );
        }
      });
    }
  }
}
