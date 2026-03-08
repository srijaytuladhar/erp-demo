import { Component, OnInit } from '@angular/core';
import { TravelExpenseDto } from '../../../model/travel-expense-report-dto';
import { TravelExpenseReportService } from '../../../service/travel-expense-report.service';
import { Router } from '@angular/router';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-travel-expense-report',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule, MatBadgeModule],
  templateUrl: './travel-expense-report.component.html',
  styleUrl: './travel-expense-report.component.css',
  providers: [TravelExpenseReportService, DialogUtilService]
})
export class TravelExpenseReportComponent implements OnInit {
  travelExpenseReportList: TravelExpenseDto[] = [];

  faPen = faPen;
  selectedStatus: string = 'PENDING';

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private travelExpenseService: TravelExpenseReportService
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.travelExpenseService.fetchAllTravelExpense(this.selectedStatus).subscribe(
      res => {
        this.travelExpenseReportList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    this.fetchAll();
  }

  makeRequest() {
    this.router.navigate(['/home/travel-expense/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/travel-expense/view/${id}`]);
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

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(travelExpense: any): boolean {
    return this.isLoggedInUser() === travelExpense.assignedTeamMember && travelExpense.status === 'PENDING';
    // return this.isLoggedInUser() !== travelExpense.submittedById && this.isLoggedInUser() === travelExpense.assignedTeamMember && travelExpense.status === 'PENDING';
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'TRAVEL_EXPENSE').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  routeToEdit(id: number) {
    this.router.navigate([`/home/travel-expense/edit/${id}`]);
  }

  rejectStatus(travelExpense: TravelExpenseDto) {
    return this.isLoggedInUser() === travelExpense.submittedById && travelExpense.status === 'REJECTED';
  }

  isAbleToEdit(travelExpense: TravelExpenseDto) {
    if ((travelExpense.stage === 'REVIEW' && travelExpense.status === 'PENDING') && travelExpense.submittedById === Number(localStorage.getItem('userId'))) {
      return true;
    } else {
      return false;
    }
  }

  resendAction(id: number) {
    this.router.navigate([`/home/travel-expense/edit`, id], {
      state: { resendMode: true }
    });
  }
}
