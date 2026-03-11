import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { StoreRequisitionService } from '../../service/store-requisition.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { StoreRequisitionDto } from '../../model/store-requistion-dto';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';
import { UtilService } from '../../service/util.service';
import { DialogUtilService } from '../utils/dialog-util.service';
import { LoadingPageComponent } from "../common/loading-page/loading-page.component";

@Component({
  selector: 'app-store-requisition',
  imports: [MatIconModule, MatTooltipModule, CommonModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, MatBadgeModule, MatButtonModule,
    MatMenuModule, MatCardModule, LoadingPageComponent],
  templateUrl: './store-requisition.component.html',
  styleUrl: './store-requisition.component.css',
  providers: [StoreRequisitionService, DialogUtilService]
})
export class StoreRequisitionComponent implements OnInit {
  storeList: StoreRequisitionDto[] = [];
  isLoading = true;
  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    public storeRequisitionServices: StoreRequisitionService
  ) {

  }
  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.isLoading = true;
    this.storeRequisitionServices.fetchAllStore().subscribe(
      res => {
        this.storeList = res;
        this.isLoading = false;
      }, err => {
        this.util.toastr(err.error.message, true);
        this.isLoading = false;
      }
    );
  }

  trimTo15(text: string): string {
    return text.length > 15 ? text.slice(0, 15) + '…' : text;
  }

  routeToCreate() {
    this.router.navigate(['/home/create-store-requisition']);
  }

  routeToView(id) {
    this.router.navigate(['/home/store-requisition/' + id]);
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

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(storeRequisition: any): boolean {
    if (this.isLoggedInUser() === storeRequisition.submittedById) return false;
    if (storeRequisition.status !== 'PENDING') return false;
    if (localStorage.getItem('officeStatus') === 'secondary') return false;

    const myDept = localStorage.getItem('department');

    if (storeRequisition.submittedByDepartment === 'Operations') {
      return myDept === 'Finance' || myDept === 'Finance and Ops';
    }

    return myDept === 'Operations' || myDept === 'Finance' || myDept === 'Finance and Ops';
  }

  isOperations(): boolean {
    return localStorage.getItem('department') === 'Operations' || localStorage.getItem('department') === 'Finance' || localStorage.getItem('department') === 'Finance and Ops';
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
  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'STORE_REQUISITION').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }
  editAction(id: number) {
    this.router.navigate(['/home/edit-store-requisition/' + id]);
  }

  resendAction(id: number) {
    this.router.navigate(['/home/edit-store-requisition/' + id], {
      state: { resendMode: true }
    });
  }

  returnAction(id: number) {
    this.storeRequisitionServices.returnBorrowedItems(id).subscribe(
      res => {
        this.util.toastr(res.message, false);
        this.fetchAll();
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  isOverdue(storeRequisition: StoreRequisitionDto): boolean {
    if (storeRequisition.projectorAction !== 'Borrow' || storeRequisition.status !== 'APPROVED' || storeRequisition.isReturned) {
      return false;
    }
    const approvedDate = new Date(storeRequisition.approvedDate);
    const returnDate = new Date(approvedDate);
    returnDate.setDate(approvedDate.getDate() + storeRequisition.borrowDays);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    returnDate.setHours(0, 0, 0, 0);

    return today > returnDate;
  }
}
