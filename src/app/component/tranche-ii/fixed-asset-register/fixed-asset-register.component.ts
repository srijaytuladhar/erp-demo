import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, NgForOf, NgIf } from "@angular/common";
import { MatCard, MatCardContent } from "@angular/material/card";
import { MatMenu, MatMenuItem, MatMenuTrigger } from "@angular/material/menu";
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatBadge } from '@angular/material/badge';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';
import { UserProfileService } from '../../../service/user-profile.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { Router } from '@angular/router';
import { AssetHandoverDto } from '../../../model/asset-handover';

@Component({
  selector: 'app-fixed-asset-register',
  imports: [
    CommonModule,
    DatePipe,
    MatCard,
    MatCardContent,
    NgForOf,
    NgIf,
    HttpClientModule,
    MatIcon,
    MatMenu,
    MatMenuTrigger,
    MatBadge,
    MatIconButton,
    MatMenuItem,
  ],
  templateUrl: './fixed-asset-register.component.html',
  styleUrl: './fixed-asset-register.component.css',
  providers: [UtilService, UserProfileService, DialogUtilService]
})
export class FixedAssetRegisterComponent implements OnInit {
  travelApprovalPlanList: any[] = [];

  constructor(
    private utilService: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private service: UserProfileService
  ) { }

  ngOnInit(): void {
    this.fetchAll();
  }
  create() {
    this.router.navigate(['/home/fixed-asset/create']);
  }


  fetchAll() {
    this.service.fetchFixedAssetRegister().subscribe(
      (res) => (this.travelApprovalPlanList = res),
      (err) => this.utilService.toastr(err.error.message, true)
    );
  }

  routeToView(id: number) {
    this.router.navigate(['/home/fixed-asset/view', id]);
  }

  approveRejectAction(assetHandover: AssetHandoverDto) {
    this.dialogUtilService.accept(assetHandover, 'FIXED_ASSET').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem('userId'));
  }

  userName(): string {
    return localStorage.getItem('name');
  }

  canView(plan: any): boolean {
    const userId = this.userName();
    return plan.handoverBy === userId || plan.handoverTo === userId;
  }

  canApproveOrReject(plan: any): boolean {
    const userId = this.userName();
    return plan.assignedTeamMember === userId && plan.status === 'PENDING';
  }

  canCancel(plan: any): boolean {
    const userId = this.userName();
    return plan.assignedBy === userId && plan.status === 'PENDING';
  }

  cancelHandover(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'FIXED_ASSET').subscribe(result => {
      if (result) {
        this.fetchAll();
      }
    });
  }

  deleteAction(id: number) {
    this.service.deleteFixedAssetRegister(id).subscribe(
      (res: any) => {
        this.utilService.toastr(res.message || 'Deleted successfully', false);
        this.fetchAll();
      },
      err => this.utilService.toastr(err.error?.message || 'Delete failed', true)
    );
  }

  isAssigned(travelApprovalPlan: any): boolean {
    return this.userName() === travelApprovalPlan.assignedTeamMember && travelApprovalPlan.status === 'PENDING';
  }

  routeToEdit(id: number) {
    this.router.navigate(['/home/fixed-asset/edit', id]);
  }

  canEdit(plan: any): boolean {
    return this.isLoggedInUser() === plan.assignedById && plan.status === 'PENDING';
  }

  isSuperAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN' || localStorage.getItem('role') === 'SUPER_ADMIN';
  }
}
