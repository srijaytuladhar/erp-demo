import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckbox } from '@angular/material/checkbox';
import { UtilService } from '../../../../service/util.service';
import { UserProfileService } from '../../../../service/user-profile.service';

@Component({
  selector: 'app-edit-vendor-profile',
  templateUrl: './edit-vendor-profile-form.component.html',
  styleUrls: ['./edit-vendor-profile-form.component.css'],
  providers: [UserProfileService, UtilService],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatCheckbox
  ]
})
export class EditVendorProfileFormComponent implements OnInit {

  vendorForm!: FormGroup;
  vendorId!: number;

  constructor(
    private fb: FormBuilder,
    private service: UserProfileService,
    private route: ActivatedRoute,
    private router: Router,
    private util: UtilService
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
      otherDocument: [false]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.vendorId = +id;
        this.loadVendorData(this.vendorId);
      }
    });
  }

  loadVendorData(id: number) {
    this.service.fetchVendorProfileById(id).subscribe(
      (data) => this.vendorForm.patchValue(data),
      (err) => this.util.toastr(err.error?.message || 'Error fetching vendor details', true)
    );
  }

  onUpdate() {
    if (!this.vendorForm.valid) {
      this.util.toastr('Please fill in required fields', true);
      return;
    }

    const vat = this.vendorForm.get('vatNumber')?.value;
    const pan = this.vendorForm.get('panNumber')?.value;
    if (!vat && !pan) {
      this.util.toastr('Either VAT or PAN number is required.', true);
      return;
    }

    const mobile = this.vendorForm.get('mobileNumber')?.value;
    const landline = this.vendorForm.get('landlineNumber')?.value;
    if (!mobile && !landline) {
      this.util.toastr('Either Mobile Number or Landline Number is required.', true);
      return;
    }

    this.service.updateVendorProfile(this.vendorId, this.vendorForm.value).subscribe(
      (res: any) => {
        this.util.toastr(res.message || 'Vendor updated successfully', false);
        this.router.navigate(['/home/vendor-profile']);
      },
      (err) => {
        this.util.toastr(err.error?.message || 'Update failed', true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/vendor-profile']);
  }

}
