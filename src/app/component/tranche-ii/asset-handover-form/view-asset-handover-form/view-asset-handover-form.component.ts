import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, NgIf } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../../service/util.service';
import { UserProfileService } from '../../../../service/user-profile.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { LogoViewComponent } from '../../../common/logo/logo-view.component';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-view-asset-handover-form',
  standalone: true,
  imports: [
    CommonModule,
    NgIf,
    HttpClientModule,
    LogoViewComponent,
    PdfDownloadComponent,
    MatButton,
    MatButton
  ],
  templateUrl: './view-asset-handover-form.component.html',
  styleUrl: './view-asset-handover-form.component.css',
  providers: [UtilService, UserProfileService, DialogUtilService]
})
export class ViewAssetHandoverFormComponent implements OnInit {
  travelExpense: any;
  loggedInUser: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private utilService: UtilService,
    private router: Router,
    private service: UserProfileService,
    private dialogUtilService: DialogUtilService
  ) {}

  ngOnInit(): void {
    this.loggedInUser = localStorage.getItem('name');
    this.fetchAll();
  }

  fetchAll(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (!idParam) return;

    this.service.fetchAssetHandoverRegisterById(Number(idParam)).subscribe(
      (res) => {
        this.travelExpense = res;
      },
      (err) => {
        this.utilService.toastr(err.error.message, true);
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/home/asset-handover']);
  }

  acceptRejectHandover(): void {
    this.dialogUtilService.accept(this.travelExpense, 'ASSET_HANDOVER', { requireAcknowledgement: true }).subscribe(result => {
      if (result) this.fetchAll();
    });
  }



  cancelHandover(): void {
    this.dialogUtilService.openDeleteDialog(this.travelExpense.id, 'ASSET_HANDOVER').subscribe(
      (result) => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  // Utility conditions for template
  canApproveOrReject(): boolean {
    return this.travelExpense?.status === 'PENDING' && this.travelExpense?.handoverTo === this.loggedInUser;
  }

  canCancel(): boolean {
    return this.travelExpense?.status === 'PENDING' && this.travelExpense?.handoverBy === this.loggedInUser;
  }

}
