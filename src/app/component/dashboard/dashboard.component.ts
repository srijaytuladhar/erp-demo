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
import { TravelApprovalPlanService } from '../../service/travel-approval-plan.service';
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
  providers: [BroadcastService, TravelApprovalPlanService]
})
export class DashboardComponent implements OnInit {
  private interval!: Subscription;

  badge: NotificationBadgeDto = new NotificationBadgeDto();

  userList: any = [];
  broadcastMessages: any[] = [];
  travelNotifications: any[] = [];
  searchQuery: string = '';

  constructor(
    private dashboardService: DashboardService,
    private broadcastService: BroadcastService,
    private travelApprovalPlanService: TravelApprovalPlanService,
    private router: Router
  ) {

  }
  ngOnInit(): void {
    this.fetchNotificationBadge();
    this.interval = interval(2000).pipe(
      catchError(err => {
        console.error('Interval error:', err);
        return of(null);
      })
    ).subscribe(() => {
      this.fetchNotificationBadge();
    });

    this.dashboardService.fetchAllUsers().subscribe({
      next: res => {
        this.userList = (res || []).filter(
          member => member.officeStatus === 'danger'
        );
      },
      error: err => console.error('Error fetching users:', err)
    });

    this.loadBroadcastMessages();
    this.loadTravelNotifications();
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

  // loadTravelNotifications() {
  //   this.travelApprovalPlanService.fetchActiveTravelNotifications().pipe(
  //     catchError(() => of([]))
  //   ).subscribe((plans: any[]) => {
  //     const currentUserName = localStorage.getItem('name') || '';
  //     this.travelNotifications = (plans || []).map(plan => {
  //       const memberNames: string[] = plan.selectedMemberNames || [];
  //       const otherNames = memberNames.filter(n => n !== currentUserName);
  //       const nameList = ['You', ...otherNames];
  //       let namesText: string;
  //       if (nameList.length === 1) {
  //         namesText = 'You are';
  //       } else if (nameList.length === 2) {
  //         namesText = nameList.join(' and ') + ' are';
  //       } else {
  //         namesText = nameList.slice(0, -1).join(', ') + ', and ' + nameList[nameList.length - 1] + ' are';
  //       }
  //
  //       const travelDates = (plan.travel || []).map((t: any) => ({
  //         start: new Date(t.travelStartDate),
  //         end: new Date(t.travelEndDate)
  //       }));
  //       const startDate = travelDates.length > 0
  //         ? new Date(Math.min(...travelDates.map((d: any) => d.start.getTime())))
  //         : null;
  //       const endDate = travelDates.length > 0
  //         ? new Date(Math.max(...travelDates.map((d: any) => d.end.getTime())))
  //         : null;
  //
  //       const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  //
  //       return {
  //         message: `${namesText} traveling to ${plan.researchSite || 'a research site'}.`,
  //         startDate: startDate ? formatDate(startDate) : 'N/A',
  //         endDate: endDate ? formatDate(endDate) : 'N/A'
  //       };
  //     });
  //   });
  // }
  loadTravelNotifications() {
    this.travelApprovalPlanService.fetchActiveTravelNotifications().pipe(
      catchError(() => of([]))
    ).subscribe((plans: any[]) => {
      const currentUserName = (localStorage.getItem('name') || '').trim();
      const currentUserId = (localStorage.getItem('userId') || '').trim();

      this.travelNotifications = (plans || []).map(plan => {
        const participantSet = new Set<string>();

        if (plan.submittedBy) {
          participantSet.add(plan.submittedBy.trim());
        }

        if (Array.isArray(plan.selectedMemberNames)) {
          plan.selectedMemberNames.forEach(name => {
            if (name) participantSet.add(name.trim());
          });
        }

        let nameList = Array.from(participantSet);
        const isCurrentUserSubmitter = String(currentUserId) === String(plan.submittedById);

        if (isCurrentUserSubmitter) {
          nameList = nameList.filter(name =>
            name.toLowerCase() !== currentUserName.toLowerCase()
          );
          nameList.unshift('You');
        }

        let namesText: string;
        if (nameList.length === 0) {
          namesText = 'Someone is';
        } else if (nameList.length === 1) {
          namesText = nameList[0] === 'You' ? 'You are' : `${nameList[0]} is`;
        } else if (nameList.length === 2) {
          namesText = `${nameList[0]} and ${nameList[1]} are`;
        } else {
          const last = nameList.pop();
          namesText = `${nameList.join(', ')}, and ${last} are`;
        }

        const travelDates = (plan.travel || []).map((t: any) => ({
          start: new Date(t.travelStartDate),
          end: new Date(t.travelEndDate)
        }));

        const startDate = travelDates.length > 0
          ? new Date(Math.min(...travelDates.map((d: any) => d.start.getTime())))
          : null;
        const endDate = travelDates.length > 0
          ? new Date(Math.max(...travelDates.map((d: any) => d.end.getTime())))
          : null;

        const formatDate = (d: Date) => d.toLocaleDateString('en-US', {
          year: 'numeric', month: 'short', day: 'numeric'
        });

        return {
          message: `${namesText} traveling to ${plan.researchSite || 'a research site'}.`,
          startDate: startDate ? formatDate(startDate) : 'N/A',
          endDate: endDate ? formatDate(endDate) : 'N/A'
        };
      });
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
    try {
      const badgeData = localStorage.getItem('dashboard_badge');
      this.badge = badgeData ? JSON.parse(badgeData) : new NotificationBadgeDto();
    } catch (e) {
      console.error('Error parsing badge:', e);
      this.badge = new NotificationBadgeDto();
    }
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
