import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { UserProfileService } from '../../../../service/user-profile.service';

@Component({
  selector: 'app-create-vendor-profile',
  providers: [UtilService, UserProfileService],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatCheckbox,
  ],
  templateUrl: './create-vendor-profile.component.html',
  styleUrl: './create-vendor-profile.component.css',
})
export class CreateVendorProfileComponent {
  vendorForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private util: UtilService,
    private service: UserProfileService
  ) {}

  ngOnInit(): void {
    this.vendorForm = this.fb.group({
      vendorId: ['', Validators.required],
      vendorName: ['', Validators.required],
      vatNumber: [''],
      panNumber: [''],
      contactPerson: ['', Validators.required],
      mobileNumber: [''],
      landlineNumber: [''],
      email: ['', [Validators.email]],
      vendorAddress: ['', Validators.required],
      vendorCategory: ['', Validators.required],

      accountName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      bankName: ['', Validators.required],
      bankLocation: ['', Validators.required],

      vendorType: ['', Validators.required],

      companyRegistration: [false],
      taxClearance: [false],
      otherDocument: [false],
    });
  }

  saveVendorForm() {
    if (this.vendorForm.valid) {
      console.log('Vendor Form Data:', this.vendorForm.value);
      // Submit form logic here
    }
    const vatNumber = this.vendorForm.get('vatNumber')?.value;
    const panNumber = this.vendorForm.get('panNumber')?.value;

    // Require at least one of them
    if (!vatNumber && !panNumber) {
      this.util.toastr('Either VAT or PAN number is required.', true);
      return;
    }

    const mobileNumber = this.vendorForm.get('mobileNumber')?.value;
    const landlineNumber = this.vendorForm.get('landlineNumber')?.value;

    // Require at least one of them
    if (!mobileNumber && !landlineNumber) {
      this.util.toastr(
        'Either Mobile Number or Landline Number is required.',
        true
      );
      return;
    }

    this.service.createVendorProfile(this.vendorForm.value).subscribe(
      (res) => {
        this.util.toastr(
          res.message,
          false
        );
        this.goBack();
      },
      (err) => {
        this.util.toastr(
          err.error.message,
          true
        );
      }
    );
  }
  goBack() {
    this.router.navigate(['/home/vendor-profile']);
  }
}
