import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StoreRequisitionDto } from '../../../model/store-requistion-dto';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { UtilService } from '../../../service/util.service';
import { LogoComponent } from "../../common/logo/logo.component";
import { DialogUtilService } from '../../utils/dialog-util.service';
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';
import { PdfDownloadComponent } from '../../utils/pdf-utils/pdf-download/pdf-download.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { LogoViewComponent } from "../../common/logo/logo-view.component";
import { AssignMemberComponent } from "../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-store-requisition',
  imports: [AssignMemberComponent, CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, MatIconModule, LogoViewComponent, AssignMemberComponent],
  templateUrl: './view-store-requisition.component.html',
  styleUrl: './view-store-requisition.component.css',
  providers: [StoreRequisitionService, DialogUtilService],
  standalone: true
})
export class ViewStoreRequisitionComponent implements OnInit {
  storeList: StoreRequisitionDto[] = [];
  viewDto: StoreRequisitionDto = new StoreRequisitionDto();
  selectedItem: any;
  ticketForm: FormGroup;
  constructor(
    private router: Router,
    public storeRequisitionServices: StoreRequisitionService,
    private util: UtilService,
    private route: ActivatedRoute,
    private dialogUtilService: DialogUtilService,
    private fb: FormBuilder
  ) {
    this.ticketForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();

  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.storeRequisitionServices.fetchById(Number(idParam)).subscribe(
      res => {
        res.items = JSON.parse(res.item);
        this.viewDto = res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
        this.ticketForm.get('assignedTo')?.setValue('');
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    )
  }

  goBack() {
    this.router.navigate(['/home/store-requisition']);
  }
  viewItem(storeid: number) {
    this.selectedItem = this.storeList.find(item => item.id === storeid);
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

  isAssignedUser(storeRequisition: StoreRequisitionDto): boolean {
    if (this.isLoggedInUser() === storeRequisition.submittedById) return false;
    if (storeRequisition.status !== 'PENDING') return false;
    if (localStorage.getItem('officeStatus') === 'secondary') return false;

    const myDept = localStorage.getItem('department');

    if (storeRequisition.submittedByDepartment === 'Operations') {
      return myDept === 'Finance' || myDept === 'Finance and Ops';
    }

    return myDept === 'Operations' || myDept === 'Finance' || myDept === 'Finance and Ops';
  }

  isAbsentAssigned(storeRequisition: StoreRequisitionDto): boolean {
    if (storeRequisition.assignedMemberOfficeStatus !== 'secondary') return false;
    if (this.isLoggedInUser() === storeRequisition.submittedById) return false;
    if (storeRequisition.status !== 'PENDING') return false;
    if (localStorage.getItem('officeStatus') === 'secondary') return false;

    const myDept = localStorage.getItem('department');

    if (storeRequisition.submittedByDepartment === 'Operations') {
      return myDept === 'Finance' || myDept === 'Finance and Ops';
    }

    return myDept === 'Operations' || myDept === 'Finance' || myDept === 'Finance and Ops';
  }

  approveRejectAction(storeRequisition: StoreRequisitionDto) {
    this.dialogUtilService.accept(storeRequisition, 'STORE_REQUISITION').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  isNotLoggedInUser(viewDto: StoreRequisitionDto) {
    console.log("name" + localStorage.getItem("name"));
    console.log("viewDto", viewDto.submittedBy);
    return localStorage.getItem('name') !== viewDto.submittedBy;
  }

  getReturnDate(approvalDate: string, days: number): string {
    if (!approvalDate || !days) return 'N/A';
    const date = new Date(approvalDate);
    if (isNaN(date.getTime())) return 'N/A';
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString();
  }

  isOverdue(): boolean {
    if (this.viewDto?.projectorAction !== 'Borrow' || this.viewDto?.status !== 'APPROVED' || this.viewDto?.isReturned) {
      return false;
    }
    const approvedDate = new Date(this.viewDto.approvedDate);
    const returnDate = new Date(approvedDate);
    returnDate.setDate(approvedDate.getDate() + this.viewDto.borrowDays);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    returnDate.setHours(0, 0, 0, 0);

    return today > returnDate;
  }

  hasReturnAction(): boolean {
    return this.viewDto?.projectorAction === 'Borrow'
      && this.viewDto?.status === 'APPROVED'
      && !this.viewDto?.isReturned
      && this.isLoggedInUser() === this.viewDto?.submittedById;
  }

  returnAction() {
    this.storeRequisitionServices.returnBorrowedItems(this.viewDto.id).subscribe(
      res => {
        this.util.toastr(res.message, false);
        this.fetchAll();
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }
}
