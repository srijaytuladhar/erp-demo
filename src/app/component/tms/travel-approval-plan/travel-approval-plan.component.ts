import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TravelApprovalPlanService } from '../../../service/travel-approval-plan.service';
import { UtilService } from '../../../service/util.service';
import { TravelApprovalPlanDto } from '../../../model/travel-approval-plan-dto';
import { CommonModule, DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-travel-approval-plan',
  imports: [CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule],
  templateUrl: './travel-approval-plan.component.html',
  styleUrl: './travel-approval-plan.component.css',
  providers:[TravelApprovalPlanService]
})
export class TravelApprovalPlanComponent implements OnInit{

  travelApprovalPlanList: TravelApprovalPlanDto[] = [];

  faPen = faPen;
  faDelete = faTrash;

  constructor(
    private router: Router,
    private util: UtilService,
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
}
