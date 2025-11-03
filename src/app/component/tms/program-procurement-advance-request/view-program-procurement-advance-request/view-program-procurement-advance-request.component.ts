import { Component, OnInit } from '@angular/core';
import { ProgramProcurementAdvanceRequestService } from '../../../../service/program-procurement-advance-request.service';
import { ProgramProcurementAdvanceRequestDto } from '../../../../model/program-procurement-advance-request-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { AmountUtilService } from '../../../utils/amount-utils/amount-util.service';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { FeatureConstant } from '../../../../config/feature-constant';
import { AssignMemberComponent } from "../../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-program-procurement-advance-request',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-program-procurement-advance-request.component.html',
  styleUrl: './view-program-procurement-advance-request.component.css',
  providers:[ProgramProcurementAdvanceRequestService, UtilService, DialogUtilService]
})
export class ViewProgramProcurementAdvanceRequestComponent implements OnInit{
  grandTotal: number = 0;
  programProcurementAdvanceRequest:  ProgramProcurementAdvanceRequestDto;
  assigneeForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService, 
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private programProcurementAdvanceRequestService: ProgramProcurementAdvanceRequestService,
    private amountUtil: AmountUtilService,
    private fb: FormBuilder
  ){
 this.assigneeForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

  isSame(): boolean {
      return this.assigneeForm.get('assignedTo').value === this.programProcurementAdvanceRequest.assignedTeamMember;
    }
    change() {  
      this.util.updateAssignee(
        this.route.snapshot.paramMap.get('id'),
        this.assigneeForm.get('assignedTo').value,
        FeatureConstant.PROGRAM_PROCUREMENT
      ).subscribe(
        res => {
            this.util.toastr(res.message, false);
            this.fetchAll();
        }, err => {
            this.util.toastr(err.error.message, true);
        }
      )
    }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.programProcurementAdvanceRequestService.fetchById(Number(idParam)).subscribe(
      res =>{ 
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.grandTotal = res.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
        this.programProcurementAdvanceRequest=res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    return this.progressMap[index].rejected;
  }

  goBack() {
    this.router.navigate(['/home/program-procurement-advance-request']);
  }

  returnAmountInWords(): string {
    return this.amountUtil.amountInWords(this.grandTotal, false);
  }

  isLoggedInUser(): number {
      return Number(localStorage.getItem("userId"));
    }
  
    isAssignedUser(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto): boolean {
      return this.isLoggedInUser() !== programProcurementAdvanceRequest.submittedById && this.isLoggedInUser() === programProcurementAdvanceRequest.assignedTeamMember && programProcurementAdvanceRequest.status === 'PENDING';
    }
  
    approveRejectAction(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto) {
      this.dialogUtilService.accept(programProcurementAdvanceRequest, 'PROGRAM_PROCUREMENT').subscribe(
        result => {
          if (result) {
            this.fetchAll();
          }
        }
      );
    }
}