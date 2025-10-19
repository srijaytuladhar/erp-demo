import {Component, OnInit} from '@angular/core';
import {UserProfileService} from '../../../../service/user-profile.service';
import {LogoViewComponent} from '../../../common/logo/logo-view.component';
import {PdfDownloadComponent} from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {UtilService} from '../../../../service/util.service';
import {ActivatedRoute, Router} from '@angular/router';
import {DialogUtilService} from '../../../utils/dialog-util.service';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-view-fixed-asset-register-form',
  imports: [
    LogoViewComponent,
    PdfDownloadComponent,
    CommonModule,
    HttpClientModule,
    MatButton,
  ],
  providers: [UtilService, UserProfileService, DialogUtilService],
  templateUrl: './view-fixed-asset-register-form.component.html',
  styleUrl: './view-fixed-asset-register-form.component.css'
})
export class ViewFixedAssetRegisterFormComponent implements OnInit{
  travelExpense: any;
  remainingWarrantyDays!: number;
  loggedInUser: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService,
    private router: Router,
    private service: UserProfileService,
    private dialogUtilService: DialogUtilService
  ) {}

  ngOnInit(): void {
    this.fetchAll();
    this.loggedInUser = localStorage.getItem('name');
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.service.fetchFixedAssetRegisterById(Number(idParam)).subscribe(
      (res) => {
        this.travelExpense = res;
        this.remainingWarrantyDays = this.calculateRemainingDays();
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/fixed-asset']);
  }

  currency(travelExpense: any): boolean {
    return travelExpense.purchaseCostInNPR !== null || travelExpense.purchaseCostInUSD !== null;
  }

  calculateRemainingDays(): number {
    if (!this.travelExpense?.purchaseDate || !this.travelExpense?.warranty) return 0;

    const purchaseDate: Date = new Date(this.travelExpense.purchaseDate);
    const warrantyDays: number = this.travelExpense.warranty;

    const expiryDate = new Date(purchaseDate);
    expiryDate.setDate(purchaseDate.getDate() + warrantyDays);

    const today = new Date();
    const diffMillis = expiryDate.getTime() - today.getTime();

    const remainingDays = Math.ceil(diffMillis / (1000 * 60 * 60 * 24));

    return remainingDays > 0 ? remainingDays : 0;
  }

  acceptRejectHandover(): void {
    this.dialogUtilService.accept(this.travelExpense, 'FIXED_ASSET').subscribe((result) => {
      if (result) {
        this.fetchAll();
      }
    });
  }


  cancelHandover(): void {
    this.dialogUtilService.openDeleteDialog(this.travelExpense.id, 'FIXED_ASSET').subscribe(
      (result) => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

}
