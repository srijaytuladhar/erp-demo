import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-travel-approval-plan',
  imports: [],
  templateUrl: './travel-approval-plan.component.html',
  styleUrl: './travel-approval-plan.component.css'
})
export class TravelApprovalPlanComponent implements OnInit{
  ngOnInit(): void {
  }

  constructor(
    private router: Router
  ) {

  }

  makeRequest() {
    this.router.navigate(['/home/travel-approval-plan/request']);
  }

}
