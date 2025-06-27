import { Component, OnInit } from '@angular/core';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../service/dashboard.service';
import { NotificationBadgeDto } from '../../model/notification-badge-dto';
import { interval, Subscription } from 'rxjs';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  imports: [CommonModule, MatProgressBarModule, MatCardModule, MatInputModule, MatIconModule, MatFormFieldModule, MatGridListModule, MatCard]
})
export class DashboardComponent implements OnInit {
  private interval!: Subscription;

  badge: NotificationBadgeDto = new NotificationBadgeDto();

  constructor(
    private dashboardService: DashboardService
  ) {

  }
  ngOnInit(): void {
    this.fetchNotificationBadge();
    this.interval = interval(5000).subscribe(() => {
      this.fetchNotificationBadge();
    });
  }

  ngOnDestroy(): void {
    if (this.interval) {
      this.interval.unsubscribe();
    }
  }

  fetchNotificationBadge() {
    this.badge = JSON.parse(sessionStorage.getItem('badge') || '{}');
     this.tasks = [
      { title: 'IMS (Inventory Management System)', count: this.returnIms(), unit: 'task assigned to you', delta: '12', icon: 'assignment', soon: false },
      { title: 'TMS (Travel Management System)', count: this.returnTms(), unit: 'task assigned to you', delta: '2', icon: 'flight', soon: false},
      { title: 'Ticketing system', count: 20, unit: 'ticket assigned to you', delta: '12', icon: 'confirmation_number', soon: false },
      { title: 'Payment Process Automation', count: null, unit: 'Coming soon....', icon: 'payments', soon: true },
      { title: 'Payroll Calculation', count: null, unit: 'Coming Soon....', icon: 'calendar_today', soon: true },
      { title: 'Digital Signature', count: null, unit: 'Coming Soon....', icon: 'draw', soon: true }
    ];
  }

 tasks = [
  { title: 'IMS (Inventory Management System)', count: this.returnIms(), unit: 'task assigned to you', delta: '12', icon: 'assignment', soon: false },
  { title: 'TMS (Travel Management System)', count: this.returnTms(), unit: 'task assigned to you', delta: '2', icon: 'flight', soon: false},
  { title: 'Ticketing system', count: 20, unit: 'ticket assigned to you', delta: '12', icon: 'confirmation_number', soon: false },
  { title: 'Payment Process Automation', count: null, unit: 'Coming soon....', icon: 'payments', soon: true },
  { title: 'Payroll Calculation', count: null, unit: 'Coming Soon....', icon: 'calendar_today', soon: true },
  { title: 'Digital Signature', count: null, unit: 'Coming Soon....', icon: 'draw', soon: true }
];

  returnIms(): number {
    return (this.badge.storeRequisition + this.badge.purchaseOrder + this.badge.purchaseRequest);
  }

  returnTms(): number {
    return (this.badge.travelApprovalPlan + this.badge.programProcurement + this.badge.eventReport + 
      this.badge.localTransportFare + this.badge.travelExpense
    );
  }

}
