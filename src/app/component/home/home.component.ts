import { ChangeDetectionStrategy, Component, inject, OnInit, viewChild } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatAccordion, MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { CommonModule } from '@angular/common';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DialogComponent } from '../utils/dialog/dialog.component';
import { DummyData } from '../../config/dummy-data';
import { DashboardService } from '../../service/dashboard.service';
import { NotificationBadgeDto } from '../../model/notification-badge-dto';
import { HttpClientModule } from '@angular/common/http';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterOutlet, HttpClientModule, MatTooltipModule, MatListModule, MatSidenavModule, MatToolbarModule, MatBadgeModule, MatSidenavModule, MatButtonModule, MatExpansionModule, MatFormFieldModule, MatIconModule, MatMenuModule, MatInputModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [DashboardService]
})
export class HomeComponent implements OnInit {
  private interval!: Subscription;
  logo: string = DummyData.LOGOV2;

  name: string = '';
  showFiller = true;
  accordion = viewChild.required(MatAccordion);
  counter = 0;
  isHandset: boolean = false;
  profileImageBase64: string = DummyData.USER;

  status = 'success';

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private breakpointObserver: BreakpointObserver,
    private dashboardService: DashboardService,
  ) {
    this.breakpointObserver.observe([Breakpoints.Handset])
      .subscribe(result => {
        this.isHandset = result.matches;
      });
    let officeStatus = localStorage.getItem('officeStatus');
    console.log('status: ' + officeStatus)
    if (officeStatus !== '' || officeStatus !== undefined || officeStatus !== null) {
      console.log('inside here')
      this.status = officeStatus;
    } else {
      console.log('inside there')
      this.status = 'success';
    }
  }

  counterInit() {
    this.counter = this.counter + 1;
  }

  updateStatus(status: any) {
    this.dashboardService.updateStatus(status).subscribe(
      res => {
        this.status = status;
        localStorage.setItem('officeStatus', status);
      }, err => {

      }
    )

  }

  getUserName() {
    if (this.name !== '' && this.name !== null) {
      // console.log(this.name)
      return this.name;
    } else if (localStorage.getItem('temp-docusign-email')) {
      return localStorage.getItem('temp-docusign-email');
    } else {
      return '';
    }
  }

  ngOnInit(): void {
    this.name = localStorage.getItem('name');
    const profileImage = localStorage.getItem('profileImage');
    if (profileImage && profileImage !== 'null') {
      this.profileImageBase64 = profileImage;
    }
    this.fetchNotificationBadge();

    this.interval = interval(10000).subscribe(() => {
      this.fetchNotificationBadge();
    });
  }

  ngOnDestroy(): void {
    if (this.interval) {
      this.interval.unsubscribe();
    }
  }

  badge: NotificationBadgeDto = new NotificationBadgeDto();

  fetchNotificationBadge() {
    this.dashboardService.fetchNotificationBadge().subscribe(
      res => {
        this.badge = res;
        localStorage.setItem('badge', JSON.stringify(this.badge));
      }, err => {

      }
    )
  }

  logout(): void {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Are you sure you want to log out?'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        localStorage.clear();
        this.router.navigate(['/login']);
      }
    });
  }

  isTempDocusign(): boolean {
    return localStorage.getItem('tp-docusign') === 'true';
  }

  profile() {
    this.router.navigate(['/home/profile']);
  }

  supportLink() {
    window.open('https://drive.google.com/drive/folders/1VxQP5NHJzPI_stgXiMP11nuVIaa2CPPC', '_blank');
  }

  route(uri: string) {
    this.router.navigate([uri]);
  }

  isSuperAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN' || localStorage.getItem('role') === 'SUPER_ADMIN';
  }

  isFinance(): boolean {
    return this.isSuperAdmin() || localStorage.getItem('department') === 'Finance' || localStorage.getItem('department') === 'Finance and Ops';
  }

  isOperationDepartment(): boolean {
    let department = localStorage.getItem('department');
    return department === 'Operations' || department === 'Finance' || this.isSuperAdmin() || localStorage.getItem('department') === 'Finance and Ops';
  }

  isPandC(): boolean {
    let department = localStorage.getItem('department');
    return department === 'People and Culture';
  }

}
