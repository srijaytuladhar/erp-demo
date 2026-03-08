import { Component, OnInit } from '@angular/core';
import { ProgramProcurementAdvanceRequestService } from '../../../service/program-procurement-advance-request.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { UtilService } from '../../../service/util.service';
import { ProgramProcurementAdvanceRequestDto } from '../../../model/program-procurement-advance-request-dto';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';

@Component({
  selector: 'app-program-procurement-advance-request',
  imports: [CommonModule, MatMenuModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule, MatBadgeModule],
  templateUrl: './program-procurement-advance-request.component.html',
  styleUrl: './program-procurement-advance-request.component.css',
  providers: [ProgramProcurementAdvanceRequestService, DialogUtilService]
})
export class ProgramProcurementAdvanceRequestComponent implements OnInit {
  programProcurementAdvanceRequestList: ProgramProcurementAdvanceRequestDto[] = [];

  faPen = faPen;
  selectedStatus: string = 'PENDING';

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private programProcurementAdvanceRequestService: ProgramProcurementAdvanceRequestService
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.programProcurementAdvanceRequestService.fetchAllProgramProcurementAdvanceRequest(this.selectedStatus).subscribe(
      res => {
        this.programProcurementAdvanceRequestList = res;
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
    this.router.navigate(['/home/program-procurement-advance-request/create']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/program-procurement-advance-request/view/${id}`]);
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

  isAssignedMember(): number {
    return Number(localStorage.getItem("userId"));
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(programProcurementAdvanceRequest: any): boolean {
    return this.isLoggedInUser() === programProcurementAdvanceRequest.assignedTeamMember && programProcurementAdvanceRequest.status === 'PENDING';
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'PROGRAM_PROCUREMENT').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }


  rejectStatus(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto) {
    return this.isLoggedInUser() === programProcurementAdvanceRequest.submittedById && programProcurementAdvanceRequest.status === 'REJECTED';
  }

  routeToEdit(id: number) {
    this.router.navigate([`/home/program-procurement-advance-request/edit/${id}`]);
  }

  isAbleToEdit(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto) {
    if ((programProcurementAdvanceRequest.stage === 'REVIEW' && programProcurementAdvanceRequest.status === 'PENDING') && programProcurementAdvanceRequest.submittedById === Number(localStorage.getItem('userId'))) {
      return true;
    } else {
      return false;
    }
  }

  resendAction(id: number) {
    this.router.navigate([`/home/program-procurement-advance-request/edit`, id], {
      state: { resendMode: true }
    });
  }
}
