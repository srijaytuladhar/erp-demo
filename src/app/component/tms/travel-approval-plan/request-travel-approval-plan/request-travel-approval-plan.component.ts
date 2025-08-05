import {Component, Input} from '@angular/core';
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
import {MatCheckbox} from '@angular/material/checkbox';
import {ProjectsComponent} from '../../../common/projects/projects.component';
import {MatIcon} from '@angular/material/icon';
import {ProjectDto} from '../../../../model/project-dto';
import {ProjectService} from '../../../../service/project.service';

@Component({
  selector: 'app-request-travel-approval-plan',
  imports: [AssignMemberComponent, CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule,  MatIcon],
  templateUrl: './request-travel-approval-plan.component.html',
  styleUrl: './request-travel-approval-plan.component.css',
  providers:[provideNativeDateAdapter(), ProjectService, TravelApprovalPlanService, UtilService, UserProfileService, DialogUtilService]
})
export class RequestTravelApprovalPlanComponent {
  travelApprovalPlanForm: FormGroup;
  projectList: ProjectDto[] = [];

  @Input() multiple: boolean = false;
  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router:Router,
    private dialog: MatDialog,
    private overlay: Overlay,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService:TravelApprovalPlanService,
    private projectService: ProjectService
  ) {}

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
      sharedVehicleMembers:[null],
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
      assignedTeamMember:[null],
      remarks: ['', Validators.required]
    }, { validators: this.dateRangeValidator });

    this.projectService.fetchAllActiveProject().subscribe(
      res => {
        this.projectList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  get lodgin() { return this.travelApprovalPlanForm.get('lodgin') as FormArray; }
  get vehicleSection() { return this.travelApprovalPlanForm.get('vehicleSection') as FormArray; }

  // dateRangeValidator(formGroup: AbstractControl): ValidationErrors | null {
  //   const travelStartControl = formGroup.get('travelStartDate');
  //   const travelEndControl = formGroup.get('travelEndDate');
  //   const lodgingStartControl = formGroup.get('lodgingStartDate');
  //   const lodgingEndControl = formGroup.get('lodgingEndDate');
  //   const vehicleStartControl = formGroup.get('vehicleStartDate');
  //   const vehicleEndControl = formGroup.get('vehicleEndDate');
  //
  //   const parseDate = (value: any): Date | null => {
  //     if (!value) return null;
  //     const d = new Date(value);
  //     return isNaN(d.getTime()) ? null : d;
  //   };
  //
  //   const travelStart = parseDate(travelStartControl?.value);
  //   const travelEnd = parseDate(travelEndControl?.value);
  //   const lodgingStart = parseDate(lodgingStartControl?.value);
  //   const lodgingEnd = parseDate(lodgingEndControl?.value);
  //   const vehicleStart = parseDate(vehicleStartControl?.value);
  //   const vehicleEnd = parseDate(vehicleEndControl?.value);
  //
  //   const today = new Date();
  //   today.setHours(0, 0, 0, 0);
  //
  //   // Clear previous errors
  //   travelStartControl?.setErrors(null);
  //   lodgingStartControl?.setErrors(null);
  //   vehicleStartControl?.setErrors(null);
  //
  //   if (travelStart && travelStart < today) {
  //     travelStartControl?.setErrors({ pastDate: 'Travel date range must be in the future.' });
  //   }
  //
  //   if (
  //     travelStart && travelEnd && lodgingStart && lodgingEnd &&
  //     (lodgingStart < travelStart || lodgingEnd > travelEnd)
  //   ) {
  //     lodgingStartControl?.setErrors({ outOfTravelRange: 'Lodging dates must be within the travel date range.' });
  //   }
  //
  //   if (
  //     travelStart && travelEnd && vehicleStart && vehicleEnd &&
  //     (vehicleStart < travelStart || vehicleEnd > travelEnd)
  //   ) {
  //     vehicleStartControl?.setErrors({ outOfTravelRange: 'Vehicle dates must be within the travel date range.' });
  //   }
  //
  //   return null;
  // }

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
      this.dialogUtilService.openSignatureDialog( this.travelApprovalPlanForm,'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const newItem:TravelApprovalPlanDto = this.travelApprovalPlanForm.value;
          this.travelApprovalPlanService.createTravelPlan(newItem).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.travelApprovalPlanForm.reset();
              this.goBack();
            }, err=> {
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
      budget:['', Validators.required],
      travelStartDate: [null, Validators.required],
      travelEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required]
    }));
  }


  removeTravel(index: number): void {
    this.travel.removeAt(index);
  }

  addLodgin() {
    this.lodgin.push(this.fb.group({
      projectName: ['', Validators.required],
      budget:['', Validators.required],
      lodginStartDate: [null, Validators.required],
      lodginEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required]
    }));
  }

  removeLodgin(index: number): void {
    this.lodgin.removeAt(index);
  }

  addVehicleSection() {
    this.vehicleSection.push(this.fb.group({
      projectName: ['', Validators.required],
      budget:['', Validators.required],
      vehicleStartDate: [null, Validators.required],
      vehicleEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required]
    }));
  }

  removeVehicleSection(index: number): void {
    this.vehicleSection.removeAt(index);
  }

}
