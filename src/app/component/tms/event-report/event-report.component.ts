import { Component, OnInit } from '@angular/core';
import { EventReportDto } from '../../../model/event-report-dto';
import { EventReportService } from '../../../service/event-report.service';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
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
  selector: 'app-event-report',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule, MatBadgeModule],
  templateUrl: './event-report.component.html',
  styleUrl: './event-report.component.css',
  providers: [EventReportService, DialogUtilService]
})
export class EventReportComponent implements OnInit {
  eventReportList: EventReportDto[] = [];

  faPen = faPen;
  faDelete = faTrash;

  selectedStatus: string = 'PENDING';

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private eventReportService: EventReportService
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  trimTo15(text: string): string {
    return text.length > 15 ? text.slice(0, 15) + '…' : text;
  }

  fetchAll() {
    this.eventReportService.fetchAllEventReport(this.selectedStatus).subscribe(
      res => {
        this.eventReportList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  filterByStatus(status: string) {
    this.selectedStatus = status;
    this.fetchAll();
  }

  isAbleToEdit(eventReport: EventReportDto): boolean {
    if ((eventReport.stage === 'REVIEW' && eventReport.status === 'PENDING') && eventReport.submittedById === Number(localStorage.getItem('userId'))) {
      return true;
    } else {
      return false;
    }
  }

  makeRequest() {
    this.router.navigate(['/home/event-report/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/event-report/view/${id}`]);
  }

  routeToEdit(id: number): void {
    this.router.navigate([`/home/event-report/edit/${id}`]);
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

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(eventReport: any): boolean {
    return this.isLoggedInUser() === eventReport.assignedTeamMember && eventReport.status === 'PENDING';
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'EVENT_REPORT').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  rejectStatus(eventReport: EventReportDto) {
    return this.isLoggedInUser() === eventReport.submittedById && eventReport.status === 'REJECTED';
  }

  resendAction(id: number) {
    this.router.navigate([`/home/event-report/edit`, id], {
      state: { resendMode: true }
    });
  }
}
