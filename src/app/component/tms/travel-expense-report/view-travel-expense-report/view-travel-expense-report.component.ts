import { Component } from '@angular/core';
import { TravelExpenseDto, AttachmentDto } from '../../../../model/travel-expense-report-dto';
import { TravelExpenseReportService } from '../../../../service/travel-expense-report.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from "../../../utils/pdf-utils/pdf-download/pdf-download.component";
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { MatButtonModule } from '@angular/material/button';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { FeatureConstant } from '../../../../config/feature-constant';
import { AssignMemberComponent } from "../../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-travel-expense-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-travel-expense-report.component.html',
  styleUrl: './view-travel-expense-report.component.css',
  providers: [TravelExpenseReportService, UtilService, DialogUtilService]
})
export class ViewTravelExpenseReportComponent {
  travelExpense: TravelExpenseDto;
  assigneeForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private travelExpenseReportService: TravelExpenseReportService,
    private fb: FormBuilder

  ) {

    this.assigneeForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

  isSame(): boolean {
    return this.assigneeForm.get('assignedTo').value === this.travelExpense.assignedTeamMember;
  }
  change() {
    this.util.updateAssignee(
      this.route.snapshot.paramMap.get('id'),
      this.assigneeForm.get('assignedTo').value,
      FeatureConstant.TRAVEL_EXPENSE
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
    this.travelExpenseReportService.fetchById(Number(idParam)).subscribe(
      res => {
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.travelExpense = res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/travel-expense']);
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index): boolean {
    return this.progressMap[index].rejected;
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssignedUser(travelExpense: TravelExpenseDto): boolean {
    return this.isLoggedInUser() === travelExpense.assignedTeamMember && travelExpense.status === 'PENDING';
  }

  approveRejectAction(travelExpense: TravelExpenseDto) {
    this.dialogUtilService.accept(travelExpense, 'TRAVEL_EXPENSE').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  get accommodationTotal(): number {
    return this.travelExpense.accommodations
      .reduce((sum, accommodation) => sum + (accommodation.total || 0), 0);
  }

  get accommodationGrandTotal(): number {
    return this.travelExpense.accommodations
      .reduce((sum, accommodation) => sum + (accommodation.grandTotal || 0), 0);
  }

  get perDiemTotal(): number {
    return this.travelExpense.perDiems
      .reduce((sum, perDiem) => sum + (perDiem.totalPerDiemAmount || 0), 0);
  }

  get transportationTotal(): number {
    return this.travelExpense.transportations
      .reduce((sum, otherExpense) => sum + (otherExpense.total || 0), 0);
  }

  get otherExpenseTotal(): number {
    return this.travelExpense.otherExpenses
      .reduce((sum, otherExpense) => sum + (otherExpense.total || 0), 0);
  }

  get travelExpenseGrandtotal(): number {
    return this.accommodationGrandTotal + this.perDiemTotal + this.transportationTotal + this.otherExpenseTotal;
  }

  get surplusDeficit(): number {
    return this.travelExpenseGrandtotal - this.travelExpense.advance;
  }

  downloadAttachment(attachment: AttachmentDto): void {
    this.travelExpenseReportService.downloadAttachment(attachment.id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = attachment.fileName;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  getAttachmentsForType(documentType: string): AttachmentDto[] {
    return (this.travelExpense.attachments || []).filter(a => a.documentType === documentType);
  }

}
