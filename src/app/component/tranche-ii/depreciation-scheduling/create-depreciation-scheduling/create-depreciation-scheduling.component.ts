import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { UserProfileService } from '../../../../service/user-profile.service';
import { UtilService } from '../../../../service/util.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-depreciation-scheduling',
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
  templateUrl: './create-depreciation-scheduling.component.html',
  styleUrl: './create-depreciation-scheduling.component.css',
})
export class CreateDepreciationSchedulingComponent implements OnInit {
  vendorForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private util: UtilService,
    private service: UserProfileService
  ) {}

  ngOnInit(): void {
    this.vendorForm = this.fb.group({
      // Vendor Details
      assetId: ['', Validators.required],
      particular: ['', Validators.required],
      slmRate: ['', Validators.required],
      openingBalance: ['', Validators.required],
      addition: ['', Validators.required],
      disposalAdjustments: ['', Validators.required],
      closingBalance: ['', Validators.required],
      depreciationLastYear: ['', Validators.required],
      depreciationThisYear: ['', Validators.required],
      depreciationThisMonth: ['', Validators.required],
      monthsUsed: ['', Validators.required],
      totalDepreciation: ['', Validators.required],
      currentYearValue: ['', Validators.required],
      previousYearValue: ['', Validators.required],
    });
  }

  saveVendorForm() {
    if (this.vendorForm.valid) {
      console.log('createDepreciationScheduling Form Data:', this.vendorForm.value);
      // Submit form logic here
    }

    this.service.createDepreciationScheduling(this.vendorForm.value).subscribe(
      (res) => {
        this.util.toastr(res.message, false);
        this.goBack();
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }
  goBack() {
    this.router.navigate(['/home/depreciation-scheduling']);
  }
}
