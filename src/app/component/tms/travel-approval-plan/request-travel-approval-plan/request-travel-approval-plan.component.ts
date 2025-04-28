import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { SignatureModalComponent } from '../../../common/signature-modal/signature-modal.component';
import { Overlay } from '@angular/cdk/overlay';
import { UserProfileService } from '../../../../service/user-profile.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';

@Component({
  selector: 'app-request-travel-approval-plan',
  imports: [AssignMemberComponent, CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule],
  templateUrl: './request-travel-approval-plan.component.html',
  styleUrl: './request-travel-approval-plan.component.css',
  providers:[provideNativeDateAdapter(), TravelApprovalPlanService, UtilService, UserProfileService]
})
export class RequestTravelApprovalPlanComponent {
  travelApprovalPlanForm: FormGroup;
  
  constructor(
    private fb: FormBuilder, 
    private util: UtilService, 
    private router:Router, 
    private dialog: MatDialog,
    private overlay: Overlay,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService:TravelApprovalPlanService
  ) {}

  ngOnInit(): void {
    this.travelApprovalPlanForm = this.fb.group({
      researchSite: ['', null],
      modeOfTransport: ['', null],
      typesOfTravel: ['', null],
      accommodation: ['', null],
      purpose: ['', null],
      inBudget: [null, Validators.required],
      shared: [null, Validators.required],
      selectedMember: [null],
      sharedVehicleMembers:[null],
      travelStartDate:[null, Validators.required],
      travelEndDate:[null, Validators.required],
      lodgingStartDate:[null, Validators.required],
      lodgingEndDate:[null, Validators.required],
      numberOfNightOrDay:[null,Validators.required],
      vehicle:[null,null],
      vehicleStartDate:[null, Validators.required],
      vehicleEndDate:[null, Validators.required],
      fromLocation:[null,Validators.required],
      toLocation:[null,Validators.required],
      assignedTeamMember:[null]
    });
  }

  saveRequestTravelForm(): void {
    if (this.travelApprovalPlanForm.valid) {
      this.dialogUtilService.openSignatureDialog( this.travelApprovalPlanForm,'assignedTeamMember', false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const newItem:TravelApprovalPlanDto = this.travelApprovalPlanForm.value;
          this.travelApprovalPlanService.createTravelPlan(newItem).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.travelApprovalPlanForm.reset();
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
}
