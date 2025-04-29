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

@Component({
  selector: 'app-program-procurement-advance-request',
  imports: [CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './program-procurement-advance-request.component.html',
  styleUrl: './program-procurement-advance-request.component.css',
  providers:[ProgramProcurementAdvanceRequestService, DialogUtilService]
})
export class ProgramProcurementAdvanceRequestComponent implements OnInit {
  programProcurementAdvanceRequestList: ProgramProcurementAdvanceRequestDto[] = [];
  
  faPen = faPen;
  faDelete = faTrash;

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private programProcurementAdvanceRequestService:ProgramProcurementAdvanceRequestService
  ) {

  }

  ngOnInit(): void {
    this.programProcurementAdvanceRequestService.fetchAllProgramProcurementAdvanceRequest().subscribe(
      res => { 
          this.programProcurementAdvanceRequestList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  makeRequest() {
    this.router.navigate(['/home/program-procurement-advance-request/create']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/program-procurement-advance-request/view/${id}`]);
  }

  accept(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto) {
    this.dialogUtilService.accept(programProcurementAdvanceRequest, 'program procurement advance');
  }

  reject(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto) {
    this.dialogUtilService.reject(programProcurementAdvanceRequest, 'program procurement advance');
  }
}
