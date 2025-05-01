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

@Component({
  selector: 'app-travel-approval-plan',
  imports: [MatButtonModule, MatMenuModule, MatIconModule,CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './travel-approval-plan.component.html',
  styleUrl: './travel-approval-plan.component.css',
  providers:[TravelApprovalPlanService, DialogUtilService]
})
export class TravelApprovalPlanComponent implements OnInit{

  travelApprovalPlanList: TravelApprovalPlanDto[] = [];

  faPen = faPen;
  faDelete = faTrash;

  constructor(
    private router: Router,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private travelApprovalPlanService:TravelApprovalPlanService
  ) {

  }

  ngOnInit(): void {
    this.travelApprovalPlanService.fetchAllTravelApprovalPlan().subscribe(
      res => { 
          this.travelApprovalPlanList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  makeRequest() {
    this.router.navigate(['/home/travel-approval-plan/request']);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/travel-approval-plan/view/${id}`]);
  }

  accept(travelApprovalPlan: TravelApprovalPlanDto) {
    this.dialogUtilService.accept(travelApprovalPlan, 'travel approval plan');
  }

  reject(travelApprovalPlan: TravelApprovalPlanDto) {
    this.dialogUtilService.reject(travelApprovalPlan, 'travel approval plan');
  }

  isLoggedInUser(): number {
    return Number(sessionStorage.getItem("userId"));
  }
}
