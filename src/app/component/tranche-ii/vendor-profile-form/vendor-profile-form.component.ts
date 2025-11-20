import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserProfileService } from '../../../service/user-profile.service';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import {DialogUtilService} from '../../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import {MatBadgeModule} from '@angular/material/badge';


@Component({
  selector: 'app-vendor-profile-form',
  imports: [
    MatBadgeModule,
    MatMenuModule,
    MatCardModule,
    MatIconModule,
    CommonModule,
    HttpClientModule,
    MatButtonModule,
  ],
  providers: [UserProfileService, UtilService, DialogUtilService],
  templateUrl: './vendor-profile-form.component.html',
  styleUrl: './vendor-profile-form.component.css',
})
export class VendorProfileFormComponent implements OnInit {
  travelApprovalPlanList: any[] = [];

  constructor(
    private router: Router,
    private service: UserProfileService,
    private dialogUtilService: DialogUtilService,
    private util: UtilService
  ) {}
  ngOnInit(): void {
    this.fetchAll();
  }
  create() {
    this.router.navigate(['/home/vendor-profile/create']);
  }

  fetchAll() {
    this.service.fetchVendorProfile().subscribe(
      (res) => {
        this.travelApprovalPlanList = res;
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }
  routeToView(id) {
    this.router.navigate(['/home/vendor-profile/view/' + id]);
  }

  isAssigned(travelApprovalPlan: any): boolean {
    return this.isLoggedInUser() === travelApprovalPlan.assignedTeamMember && travelApprovalPlan.status === 'ACTIVE';
  }

  protected isLoggedInUser() {
    return Number(localStorage.getItem("userId"));
  }

  isSuperAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN' || localStorage.getItem('role') === 'SUPER_ADMIN';
  }

  protected deleteAction(id) {
    this.dialogUtilService.openDeleteDialog(id, 'VENDOR_PROFILE').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }


  protected routeToEdit(id) {
    this.router.navigate(['/home/vendor-profile/edit/' +id]);
  }
}
