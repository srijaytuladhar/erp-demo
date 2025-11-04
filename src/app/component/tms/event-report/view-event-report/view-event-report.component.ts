import { Component, OnInit } from '@angular/core';
import { EventReportDto } from '../../../../model/event-report-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { EventReportService } from '../../../../service/event-report.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { FeatureConstant } from '../../../../config/feature-constant';
import { AssignMemberComponent } from "../../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-event-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-event-report.component.html',
  styleUrl: './view-event-report.component.css',
  providers: [EventReportService, UtilService, DialogUtilService]
})
export class ViewEventReportComponent implements OnInit{

  eventReport:  EventReportDto;
  assigneeForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService, 
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private eventReportService: EventReportService,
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
      return this.assigneeForm.get('assignedTo').value === this.eventReport.assignedTeamMember;
    }
    change() {  
      this.util.updateAssignee(
        this.route.snapshot.paramMap.get('id'),
        this.assigneeForm.get('assignedTo').value,
        FeatureConstant.EVENT_REPORT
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
    this.eventReportService.fetchById(Number(idParam)).subscribe(
      res =>{
        this.eventReport=res;   
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/event-report']);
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

  isAssignedUser(eventReport: EventReportDto): boolean {
    return this.isLoggedInUser() !== eventReport.submittedById && this.isLoggedInUser() === eventReport.assignedTeamMember && eventReport.status === 'PENDING';
  }

  approveRejectAction(eventReport: EventReportDto) {
    this.dialogUtilService.accept(eventReport, 'EVENT_REPORT').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }
}
