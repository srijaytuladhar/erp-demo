import { Component, OnInit } from '@angular/core';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatButtonModule } from '@angular/material/button';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardService } from '../../service/dashboard.service';
import { BroadcastService } from '../../service/broadcast.service';
import { NotificationBadgeDto } from '../../model/notification-badge-dto';
import { interval, Subscription, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LogoComponent } from "../common/logo/logo.component";
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  imports: [CommonModule, FormsModule, HttpClientModule, MatProgressBarModule, MatCardModule, MatInputModule, MatIconModule, MatFormFieldModule, MatGridListModule, MatCard, MatButtonModule, LogoComponent],
  providers: [BroadcastService]
})
export class DashboardComponent implements OnInit {
  private interval!: Subscription;

  badge: NotificationBadgeDto = new NotificationBadgeDto();

  userList: any = [];
  broadcastMessages: any[] = [];
  searchQuery: string = '';

  constructor(
    private dashboardService: DashboardService,
    private broadcastService: BroadcastService,
    private router: Router
  ) {

  }
  ngOnInit(): void {
    this.fetchNotificationBadge();
    this.interval = interval(2000).subscribe(() => {
      this.fetchNotificationBadge();
    });
    this.dashboardService.fetchAllUsers().subscribe(
      res => {
        this.userList = res;
        this.userList = this.userList.filter(
          member => member.officeStatus === 'danger'
        );
      }, err => {

      }
    );

    this.loadBroadcastMessages();
  }

  ngOnDestroy(): void {
    if (this.interval) {
      this.interval.unsubscribe();
    }
  }

  loadBroadcastMessages() {
    this.broadcastService.getActiveMessages().pipe(
      catchError(() => of([]))
    ).subscribe((messages: any[]) => {
      this.broadcastMessages = messages || [];
    });
  }

  isSuperAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN' || localStorage.getItem('role') === 'SUPER_ADMIN';
  }

  redirect(uri) {
    if (uri) {
      this.router.navigate(['/home/' + uri]);
    }
  }

  get filteredTasks() {
    if (!this.searchQuery || this.searchQuery.trim() === '') {
      return this.tasks;
    }
    const query = this.searchQuery.toLowerCase();
    return this.tasks.filter(task => task.title.toLowerCase().includes(query));
  }

  fetchNotificationBadge() {
    this.badge = JSON.parse(localStorage.getItem('badge') || '{}');
    this.tasks = [
      { title: 'IMS (Inventory Management System)', count: this.returnIms(), unit: 'task assigned to you', delta: '12', icon: 'assignment', soon: false, redirect: 'store-requisition' },
      { title: 'TMS (Travel Management System)', count: this.returnTms(), unit: 'task assigned to you', delta: '2', icon: 'flight', soon: false, redirect: 'travel-approval-plan' },
      { title: 'Ticketing system', count: this.returnTicket(), unit: 'ticket assigned to you with ' + this.returnTicketProgress() + '% completion', delta: '12', icon: 'confirmation_number', soon: false, redirect: 'ticket-management' },
      { title: 'Payment Automation', count: this.returnPaymentAutomation(), unit: 'payment listed for processing', icon: 'payments', soon: false, redirect: 'payment-automation' },
      { title: 'Budget vs Expenditure', count: null, unit: 'Coming Soon....', icon: 'calendar_today', soon: true },
      { title: 'Digital Signature', count: this.returnDocusignAssigned(), unit: 'assigned to you', icon: 'draw', soon: false, redirect: 'docusign' }
    ];
  }

  tasks = [
    { title: 'IMS (Inventory Management System)', count: this.returnIms(), unit: 'task assigned to you', delta: '12', icon: 'assignment', soon: false, redirect: 'store-requisition' },
    { title: 'TMS (Travel Management System)', count: this.returnTms(), unit: 'task assigned to you', delta: '2', icon: 'flight', soon: false, redirect: 'travel-approval-plan' },
    { title: 'Ticketing system', count: this.returnTicket(), unit: 'ticket assigned to you with ' + this.returnTicketProgress() + '% completion', delta: '12', icon: 'confirmation_number', soon: false, redirect: 'ticket-management' },
    { title: 'Payment Automation', count: null, unit: 'Coming soon....', icon: 'payments', soon: false, redirect: 'payment-automation' },
    { title: 'Budget vs Expenditure', count: null, unit: 'Coming Soon....', icon: 'calendar_today', soon: true },
    { title: 'Digital Signature', count: this.returnDocusignAssigned(), unit: 'assigned to you', icon: 'draw', soon: false, redirect: 'docusign' }
  ];

  returnIms(): number {
    return (this.badge.storeRequisition + this.badge.purchaseOrder + this.badge.purchaseRequest);
  }

  returnTms(): number {
    return (this.badge.travelApprovalPlan + this.badge.programProcurement + this.badge.eventReport +
      this.badge.localTransportFare + this.badge.travelExpense
    );
  }

  returnTicket(): number {
    return (this.badge.ticketManagement);
  }

  returnTicketProgress(): number {
    return (this.badge.ticketManagementProgress);
  }

  returnDocusignAssigned(): number {
    return (this.badge.docusignAssigned);
  }

  returnPaymentAutomation(): number {
    return (this.badge.paymentApproved);
  }



}
