import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TravelApprovalPlanService } from '../../../service/travel-approval-plan.service';
import { UtilService } from '../../../service/util.service';
import { TravelApprovalPlanDto } from '../../../model/travel-approval-plan-dto';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { MatIconModule } from '@angular/material/icon';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { DialogComponent } from '../../utils/dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-travel-approval-plan',
  imports: [MatButtonModule, MatMenuModule, MatIconModule, CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule, MatBadgeModule, FormsModule, MatPaginatorModule],
  templateUrl: './travel-approval-plan.component.html',
  styleUrl: './travel-approval-plan.component.css',
  providers: [TravelApprovalPlanService, DialogUtilService]
})
export class TravelApprovalPlanComponent implements OnInit {

  travelApprovalPlanList: TravelApprovalPlanDto[] = [];
  faPen = faPen;
  faDelete = faTrash;
  isExtendPopupOpen = false;
  extendReason: string = '';
  extendTravelPlanId: number | null = null;

  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 25, 100];

  get paginatedList(): TravelApprovalPlanDto[] {
    const startIndex = this.pageIndex * this.pageSize;
    return this.travelApprovalPlanList.slice(startIndex, startIndex + this.pageSize);
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.pageIndex = event.pageIndex;
  }

  selectedStatus: string = 'PENDING';

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService: TravelApprovalPlanService
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  public fetchAll() {
    this.travelApprovalPlanService.fetchAllTravelApprovalPlan(this.selectedStatus).subscribe(
      res => {
        this.travelApprovalPlanList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    this.pageIndex = 0;
    this.fetchAll();
  }

  isAssigned(travelApprovalPlan: any): boolean {
    return this.isLoggedInUser() === travelApprovalPlan.assignedTeamMember && travelApprovalPlan.status === 'PENDING';
  }

  makeRequest() {
    this.router.navigate(['/home/travel-approval-plan/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/travel-approval-plan/view/${id}`]);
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

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'TRAVEL_APPROVAL_PLAN').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  routeToEdit(id: number) {
    this.router.navigate([`/home/travel-approval-plan/edit/${id}`]);
  }

  rejectStatus(travelApprovalPlan: TravelApprovalPlanDto) {
    return this.isLoggedInUser() === travelApprovalPlan.submittedById && travelApprovalPlan.status === 'REJECTED';
  }

  isAbleToEdit(travelApprovalPlan: TravelApprovalPlanDto) {
    if ((travelApprovalPlan.stage === 'APPROVE' && travelApprovalPlan.status === 'PENDING') && travelApprovalPlan.submittedById === Number(localStorage.getItem('userId'))) {
      return true;
    } else {
      return false;
    }
  }

  resendAction(id: number) {
    this.router.navigate([`/home/travel-approval-plan/edit`, id], {
      state: { resendMode: true }
    });
  }

  isAbleToExtend(travelApprovalPlan: TravelApprovalPlanDto) {
    if (travelApprovalPlan.stage === 'APPROVE' && travelApprovalPlan.status === 'APPROVED') {
      return true;
    } else {
      return false;
    }
  }

  openExtendPopup(travelApprovalPlan: TravelApprovalPlanDto) {
    this.extendTravelPlanId = travelApprovalPlan.id;
    this.extendReason = '';
    this.isExtendPopupOpen = true;
  }

  closeExtendPopup(event?: MouseEvent) {
    if (!event || (event.target as HTMLElement).classList.contains('overlay')) {
      this.isExtendPopupOpen = false;
    }
  }

  confirmExtend() {
    if (this.extendTravelPlanId && this.extendReason && this.extendReason.trim() !== '') {
      this.router.navigate([`/home/travel-approval-plan/edit`, this.extendTravelPlanId], {
        state: { extendReason: this.extendReason }
      });
      this.closeExtendPopup();
    }
  }
}
