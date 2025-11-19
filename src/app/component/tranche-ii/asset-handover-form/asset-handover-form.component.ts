import { Component, OnInit } from '@angular/core';
import { DatePipe, NgForOf, NgIf, CommonModule } from '@angular/common';
import { MatCard, MatCardContent } from '@angular/material/card';
import { Router } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { UserProfileService } from '../../../service/user-profile.service';
import {HttpClientModule} from '@angular/common/http';
import {LocalTransportFareClaimDto} from '../../../model/local-transport-fare-claim-dto';
import {MatIcon} from '@angular/material/icon';
import {DialogUtilService} from '../../utils/dialog-util.service';
import {MatMenu, MatMenuItem, MatMenuTrigger} from '@angular/material/menu';
import {AssetHandoverDto} from '../../../model/asset-handover';
import {MatBadge} from '@angular/material/badge';
import {MatIconButton} from '@angular/material/button';

@Component({
  selector: 'app-asset-handover-form',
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
  templateUrl: './asset-handover-form.component.html',
  styleUrl: './asset-handover-form.component.css',
  providers: [UtilService, UserProfileService, DialogUtilService]
})
export class AssetHandoverFormComponent implements OnInit {
  travelApprovalPlanList: any[] = [];

  constructor(
    private utilService: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,

    private service: UserProfileService
  ) {}

  ngOnInit(): void {
    this.fetchAll();
  }

  create() {
    this.router.navigate(['/home/asset-handover/create']);
  }

  fetchAll() {
    this.service.fetchAssetHandoverRegister().subscribe(
      (res) => (this.travelApprovalPlanList = res),
      (err) => this.utilService.toastr(err.error.message, true)
    );
  }

  routeToView(id: number) {
    this.router.navigate(['/home/asset-handover/view', id]);
  }

  approveRejectAction (assetHandover: AssetHandoverDto) {
    this.dialogUtilService.accept(assetHandover, 'ASSET_HANDOVER', { requireAcknowledgement: true }).subscribe(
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
    return plan.handoverTo === userId && plan.status === 'PENDING';
  }

  canCancel(plan: any): boolean {
    const userId = this.userName();
    return plan.handoverBy === userId && plan.status === 'PENDING';
  }

  cancelHandover(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'ASSET_HANDOVER').subscribe(result => {
      if (result) {
        this.fetchAll();
      }
    });
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'ASSET_HANDOVER').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  isAssigned(travelApprovalPlan: any): boolean {
    return this.userName() === travelApprovalPlan.handoverTo && travelApprovalPlan.status === 'PENDING';
  }
}
