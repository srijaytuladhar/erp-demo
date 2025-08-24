import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LoadingPageComponent } from '../common/loading-page/loading-page.component';
import { Router } from '@angular/router';
import { UtilService } from '../../service/util.service';
import { PaymentAutomationService } from '../../service/payment-automation.service';
import { PaymentAutomationDto } from '../../model/payment-automation-dto';
import { DialogComponent } from '../utils/dialog/dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-payment-automation',
  imports: [MatIconModule, MatTooltipModule,CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule,MatBadgeModule,MatButtonModule,
    MatMenuModule,  MatCardModule, LoadingPageComponent],
  templateUrl: './payment-automation.component.html',
  styleUrl: './payment-automation.component.css',
  providers:[PaymentAutomationService]
})
export class PaymentAutomationComponent {
  paymentList: PaymentAutomationDto[] = [];
  isLoading = true;

  constructor(
    private util: UtilService,
    private dialog: MatDialog,
    private paymentAutomationService: PaymentAutomationService,
    private router: Router
  ) {

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.paymentAutomationService.fetchAllPayments().subscribe(
      res => { 
          this.paymentList = res;
          this.isLoading = false;
      }, err => {
        this.isLoading = false;
        this.util.toastr(err.error.message, true);
      }
    );
  }
  
  replaceUnderscore(val: string) {
    return val.replaceAll('_', ' ');
  }

  route(payment: any) {
    if (payment.feature === 'TRAVEL_APPROVAL_PLAN') {
      this.router.navigate(['home/travel-approval-plan/view/' + payment.featureId]);
    }
    if (payment.feature === 'GOODS_RECEIVE_NOTE') {
      this.router.navigate(['home/grn-form/view/' + payment.featureId]);
    }
    if (payment.feature === 'PROGRAM_PROCUREMENT') {
      this.router.navigate(['home/program-procurement-advance-request/view/' + payment.featureId]);
    }
    if (payment.feature === 'LOCAL_TRANSPORT') {
      this.router.navigate(['home/local-transport-fare-claim/view/' + payment.featureId]);
    }
    if (payment.feature === 'TRAVEL_EXPENSE') {
      this.router.navigate(['home/travel-expense/view/' + payment.featureId]);
    }
  }

  isSuperAdmin(): boolean {
    return localStorage.getItem('role') === 'ADMIN' || localStorage.getItem('role') === 'SUPER_ADMIN'; 
  }

  isFinance(): boolean {
    return localStorage.getItem('department')=== 'Finance';
  }

  isSubmittedByCurrentUser(id: number): boolean {
    return Number(localStorage.getItem('userId')) === id;
  }

  showVerify(payment: PaymentAutomationDto): boolean {
    return payment.status != 'APPROVED' && payment.status !='DISBURSED' && (this.isSuperAdmin() || (this.isFinance() && payment.daysRemaining !== -1));
  }

  showConfirm(payment: PaymentAutomationDto): boolean {
    return payment.status === 'DISBURSED' && this.isSubmittedByCurrentUser(payment.submittedById);
  }

  getBadgeClass(payment: PaymentAutomationDto): string {
    if (payment.status === 'APPROVED') {
      return 'badge bg-success';
    }

    const days = payment.daysRemaining;
    if (days >= 3 && days <= 5) {
      return 'badge bg-success';
    } else if (days >= 0 && days <= 2) {
      return 'badge bg-danger';
    } else {
      return 'badge bg-secondary';
    }
  }

  getDaysRemainingText(payment: PaymentAutomationDto): string {
    if (payment.status === 'APPROVED') return 'COMPLETED';
    if (payment.daysRemaining === -1) return 'EXPIRED';
    return `${payment.daysRemaining} ${payment.daysRemaining === 1 || payment.daysRemaining === 0 ? 'day' : 'days'}`;
  }

  openVerifyPaymentDialog(id: number) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Do you want to disburse this payment?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.paymentAutomationService.verifyPayment(id).subscribe(
          res => {
            this.util.toastr("Payment verified successfully", false);
            this.fetchAll();
          },
          err => {
            this.util.toastr("Error", true);
          }
        );
      }
    });
  }

  confirmPaymentDialog(id: number) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Did you receive notification from bank? If not please wait for 2-3 working days.'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      const payload: PaymentAutomationDto = { paymentCollected: result};

      this.paymentAutomationService.confirmPayment(id, payload).subscribe(
        res => {
          this.util.toastr("Payment verified successfully", false);
          this.fetchAll();
        },
        err => {
          this.util.toastr("Error verifying payment", true);
        }
      );
    });
  }
}
