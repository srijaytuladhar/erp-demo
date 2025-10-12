import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserProfileService } from '../../../service/user-profile.service';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatMenu } from '@angular/material/menu';

@Component({
  selector: 'app-depreciation-scheduling',
  imports: [
    MatIcon,
    MatMenu,
    MatCard,
    MatCardContent,
    CommonModule,
    HttpClientModule,
  ],
  templateUrl: './depreciation-scheduling.component.html',
  styleUrl: './depreciation-scheduling.component.css',
  providers: [UserProfileService, UtilService],
})
export class DepreciationSchedulingComponent {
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
    this.router.navigate(['/home/depreciation-scheduling/create']);
  }

  fetchAll() {
    this.service.fetchDepreciationScheduling().subscribe(
      (res) => {
        this.travelApprovalPlanList = res;
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }
  routeToView(id) {
    this.router.navigate(['/home/depreciation-scheduling/view/' + id]);
  }
}
