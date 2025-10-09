import { Component, OnInit } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatMenu } from '@angular/material/menu';
import { Router } from '@angular/router';
import { UserProfileService } from '../../../service/user-profile.service';
import { UtilService } from '../../../service/util.service';
import { MatCard, MatCardContent } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-vendor-profile-form',
  imports: [
    MatIcon,
    MatMenu,
    MatCard,
    MatCardContent,
    CommonModule,
    HttpClientModule,
  ],
  providers: [UserProfileService, UtilService],
  templateUrl: './vendor-profile-form.component.html',
  styleUrl: './vendor-profile-form.component.css',
})
export class VendorProfileFormComponent implements OnInit {
  travelApprovalPlanList: any[] = [];

  constructor(
    private router: Router,
    private service: UserProfileService,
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
}
