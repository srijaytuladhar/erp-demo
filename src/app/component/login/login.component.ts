import { ChangeDetectionStrategy, Component, ElementRef, inject, QueryList, ViewChildren } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { HttpClientModule } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UtilService } from '../../service/util.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-login',
  imports: [HttpClientModule, MatCardModule, LogoComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  providers: [AuthService, UtilService],
})
export class LoginComponent {

  showPassword: boolean = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private util: UtilService
  ) { }

  login(username: string, password: string) {
    this.authService.login(username, password).subscribe(
      (res) => {
        localStorage.setItem('token', res.token!);
        localStorage.setItem('email', res.email!);
        localStorage.setItem('role', res.role!);
        localStorage.setItem('name', res.name!);
        localStorage.setItem('userId', String(res.userId));
        localStorage.setItem('department', res.department!);
        localStorage.setItem('profileImage', res.profileImage || '');
        localStorage.setItem('signatureImage', res.signatureImage || '');
        localStorage.setItem('officeStatus', res.officeStatus || 'AVAILABLE');
        localStorage.setItem('canApproveStoreRequisition', String(res.canApproveStoreRequisition));
        
        const redirectUrl = localStorage.getItem('currentUrl');
        if (redirectUrl && redirectUrl !== '/login') {
          this.router.navigate([redirectUrl]);
        } else {
          this.router.navigate(['/home/dashboard']);
        }
      },
      (error) => {
        const msg = error?.error?.message || error?.message || 'Invalid Username or Password';
        this.openSnackBar(`Error: ${msg}`, 'Close');
        console.error('===== CAPACITOR LOGIN ERROR =====', JSON.stringify(error, null, 2));
      }
    );
  }

  private _snackBar = inject(MatSnackBar);

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action, {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar'],
    });
  }

  readonly dialog = inject(MatDialog);

  openDialog() {
    const dialogRef = this.dialog.open(DialogContentExampleDialog);

    dialogRef.afterClosed().subscribe((result) => { });
  }
}

import {
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { CommonModule } from '@angular/common';
import { LogoComponent } from "../common/logo/logo.component";
@Component({
  selector: 'forget-password-dialog',
  templateUrl: 'forget-password.html',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    CommonModule,
    HttpClientModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [AuthService, UtilService],
})
export class DialogContentExampleDialog {
  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    firstCtrl: ['', Validators.required],
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl: ['', Validators.required],
  });
  thirdFormGroup = this._formBuilder.group({
    confirmPassword: ['', Validators.required],
    newPassword: ['', Validators.required],
  });
  isEditable = false;

  constructor(private util: UtilService, private authService: AuthService) { }

  forgetPassword() {
    this.authService.forgetPassword(this.firstFormGroup.get('firstCtrl')?.value).subscribe(
      res => {
        // this.util.toastr(res.message, false);
      },
      err => {
        // this.util.toastr(err.error.message, false);
      }
    );
  }

  resetPassword() {
    this.authService.changePassword(
      this.firstFormGroup.get('firstCtrl')?.value,
      this.fullOtp(),
      this.thirdFormGroup.get('confirmPassword')?.value,
      this.thirdFormGroup.get('newPassword')?.value,
    ).subscribe(
      res => {
        this.util.toastr(res.message, false);
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    )
  }

  isOtp = false;
  showErrMessage = false;
  verifyOtp(stepper: MatStepper) {
    this.authService.verifyOtp(this.firstFormGroup.get('firstCtrl')?.value, this.fullOtp()).subscribe(
      res => {
        this.showErrMessage = false;
        this.isOtp = true;
        stepper.next();
        // this.util.toastr(res.message, false);
      },
      err => {
        this.isOtp = false;
        this.util.toastr(err.error.message, true);
        this.showErrMessage = true;
      }
    );
  }

  isOtpValid(): boolean {
    if (this.fullOtp().length === 4) {
      return true;
    }
    return false;
  }

  otpForm = new FormGroup({
    otp0: new FormControl(''),
    otp1: new FormControl(''),
    otp2: new FormControl(''),
    otp3: new FormControl('')
  });

  otpControls = ['otp0', 'otp1', 'otp2', 'otp3'];

  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>;

  onInput(event: any, index: number): void {
    const input = event.target;
    const value = input.value;

    if (value.length === 1 && index < this.otpControls.length - 1) {
      const inputsArray = this.otpInputs.toArray();
      inputsArray[index + 1].nativeElement.focus();
    }
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace' && input.value === '' && index > 0) {
      const inputsArray = this.otpInputs.toArray();
      inputsArray[index - 1].nativeElement.focus();
    }
  }

  fullOtp(): string {
    return this.otpControls.map(control => this.otpForm.get(control)?.value).join('');
  }
}
