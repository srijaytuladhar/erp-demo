import { Component, OnInit } from '@angular/core';
import { TravelApprovalPlanService } from '../../../../service/travel-approval-plan.service';
import { TravelApprovalPlanDto } from '../../../../model/travel-approval-plan-dto';
import { UtilService } from '../../../../service/util.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { DummyData } from '../../../../config/dummy-data';
import { LogoComponent } from "../../../common/logo/logo.component";
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { AssignMemberComponent } from "../../../common/assign-member/assign-member.component";
import { FeatureConstant } from '../../../../config/feature-constant';

@Component({
  selector: 'app-view-travel-approval-plan',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-travel-approval-plan.component.html',
  styleUrl: './view-travel-approval-plan.component.css',
  providers:[TravelApprovalPlanService, UtilService, DialogUtilService]
})
export class ViewTravelApprovalPlanComponent implements OnInit{
 
  travelApprovalPlan:  TravelApprovalPlanDto;
  ticketForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private util:UtilService, 
    private router:Router,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService:TravelApprovalPlanService,
    private fb: FormBuilder
  ){
 this.ticketForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

  isSame(): boolean {
    return this.ticketForm.get('assignedTo').value === this.travelApprovalPlan.assignedTeamMember;
  }
  change() {
    console.log('test')
    console.log(this.ticketForm.get('assignedTo').value);

    this.util.updateAssignee(
      this.route.snapshot.paramMap.get('id'),
      this.ticketForm.get('assignedTo').value,
      FeatureConstant.TRAVEL_APPROVAL_PLAN
    ).subscribe(
      res => {
          this.util.toastr(res.message, false);
          this.fetchAll();
      }, err => {
          this.util.toastr(err.error.message, true);
      }
    )
  }

  fetchAll(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.travelApprovalPlanService.fetchById(Number(idParam)).subscribe(
      res =>{
        this.travelApprovalPlan=res;
        this.ticketForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/travel-approval-plan']);
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    return this.progressMap[index].rejected;
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssignedUser(travelApprovalPlan: TravelApprovalPlanDto): boolean {
    return this.isLoggedInUser() === travelApprovalPlan.submittedById && this.isLoggedInUser() === travelApprovalPlan.assignedTeamMember && travelApprovalPlan.status === 'PENDING';
  }

  approveRejectAction(travelApprovalPlan: TravelApprovalPlanDto) {
    this.dialogUtilService.accept(travelApprovalPlan, 'TRAVEL_APPROVAL_PLAN').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

}
