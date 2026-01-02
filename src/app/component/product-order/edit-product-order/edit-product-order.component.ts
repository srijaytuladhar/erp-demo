import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ProductOrderService } from '../../../service/product-order.service';
import { UtilService } from '../../../service/util.service';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemsService } from '../../../service/items.service';
import { UsersService } from '../../../service/users.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { UserProfileService } from '../../../service/user-profile.service';

@Component({
  selector: 'app-edit-product-order',
  imports: [
    CommonModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatIconModule,
    MatCheckboxModule,
  ],
  templateUrl: './edit-product-order.component.html',
  styleUrl: './edit-product-order.component.css',
  providers: [
    ProductOrderService,
    UserProfileService,
    UtilService,
    provideNativeDateAdapter(),
    ItemsService,
    UsersService,
    DialogUtilService,
  ],
})
export class EditProductOrderComponent implements OnInit {
  productOrderForm!: FormGroup;
  vendorList: any[] = [];
  poId: any;
  resendMode = false;

  countryCodes = [
    { name: 'NEP', value: '+977' },
    { name: 'IND', value: '+91' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private productOrderService: ProductOrderService,
    private util: UtilService,
    private userProfileService: UserProfileService,
    private dialogUtilService: DialogUtilService,
  ) {}

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;
    this.poId = this.route.snapshot.paramMap.get('id');

    // Initialize form
    this.productOrderForm = this.fb.group({
      possibleFrom: ['', Validators.required],
      possibleAddress: ['', Validators.required],
      possibleEmail: ['', Validators.required],
      possiblePanNumber: ['', Validators.required],
      possiblePhoneNumber: ['', Validators.required],
      vendorPanVat: ['', Validators.required],
      vendorName: ['', Validators.required],
      vendorId: ['', Validators.required],
      address: ['', Validators.required],
      email: ['', Validators.required],
      countryCode: ['', Validators.required],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      products: this.fb.array([]),
      assignedTeamMember: [null],
    });

    this.fetchVendorList();

    this.productOrderForm.get('vendorId')?.valueChanges.subscribe((vendorId) => {
      const selectedVendor = this.vendorList.find((v) => v.id === vendorId);
      if (selectedVendor) {
        this.productOrderForm.patchValue({
          vendorName: selectedVendor.vendorName,
          vendorPanVat: selectedVendor.panNumber || selectedVendor.vatNumber,
          address: selectedVendor.vendorAddress,
          email: selectedVendor.email,
          phoneNumber: selectedVendor.mobileNumber.slice(-10),
          countryCode: selectedVendor.mobileNumber.replace(/\d{10}$/, ''),
        });
      }
    });
  }

  fetchVendorList(): void {
    this.userProfileService.fetchVendorProfile().subscribe(
      (res: any[]) => {
        this.vendorList = res;
        this.loadExistingPO();
      },
      () => this.util.toastr('Failed to load vendor list', true),
    );
  }

  loadExistingPO(): void {
    if (!this.poId) return;

    this.productOrderService.fetchById(this.poId).subscribe(
      (res: any) => {
        const selectedVendor = this.vendorList.find(v => v.vendorName === res.vendorName);

        this.productOrderForm.patchValue({
          possibleFrom: res.possibleFrom ? res.possibleFrom : 'Sambhav (Possible)',
          possibleAddress: res.possibleAddress ? res.possibleAddress : 'Naxal, Kathmandu',
          possibleEmail: res.possibleEmail ? res.possibleEmail : 'procurement@possiblehealth.org',
          possiblePhoneNumber: res.possiblePhoneNumber ? res.possiblePhoneNumber : '+977-9860281776',
          possiblePanNumber: res.possiblePanNumber ? res.possiblePanNumber : '614634668',

          vendorId: selectedVendor ? selectedVendor.id : null,
          vendorPanVat: res.vendorPanVat,
          vendorName: res.vendorName,
          address: res.address,
          email: res.email,
          phoneNumber: res.phoneNumber.slice(-10),
          countryCode: res.phoneNumber.replace(/\d{10}$/, ''),
          assignedTeamMember: res.assignedTeamMember,
        });

        this.Products.clear();
        res.products.forEach((p: any) => {
          this.Products.push(
            this.fb.group({
              description: [p.description, Validators.required],
              quantity: [p.quantity, Validators.required],
              unitPrice: [p.unitPrice, Validators.required],
              vatApplicable: [p.vatApplicable],
              linePrice: [{ value: p.linePrice, disabled: true }],
            })
          );
        });
      },
      () => this.util.toastr('Failed to load purchase order', true),
    );
  }

  get Products(): FormArray {
    return this.productOrderForm.get('products') as FormArray;
  }

  addProductOrder(): void {
    this.Products.push(
      this.fb.group({
        description: ['', Validators.required],
        quantity: ['', Validators.required],
        unitPrice: ['', Validators.required],
        vatApplicable: [false],
        linePrice: [{ value: 0, disabled: true }],
      }),
    );
  }

  removeProductOrder(index: number): void {
    this.Products.removeAt(index);
  }

  updateProductOrder(): void {
    if (this.productOrderForm.invalid) {
      this.util.toastr('Please fill all fields', true);
      return;
    }

    if (this.resendMode) {
      this.dialogUtilService
        .openSignatureDialog(this.productOrderForm, 'assignedTeamMember', false, null, false)
        .subscribe((selectedSignature) => {
          if (!selectedSignature) return;

          const payload = this.preparePayload(true);

          console.log('Payload for resendMode:', JSON.stringify(payload, null, 2));

          this.productOrderService.updateProductOrder(payload).subscribe(
            () => {
              this.util.toastr('Purchase order resent successfully', false);
              this.goBack();
            },
            () => this.util.toastr('Error resending purchase order', true),
          );
        });

      return;
    }

    const payload = this.preparePayload(false);

    console.log('Payload for update:', JSON.stringify(payload, null, 2));

    this.productOrderService.updateProductOrder(payload).subscribe(
      () => {
        this.util.toastr('Purchase order updated successfully', false);
        this.goBack();
      },
      () => this.util.toastr('Error updating purchase order', true),
    );
  }

  preparePayload(isResend: boolean) {
    const payload = { ...this.productOrderForm.value };

    payload.phoneNumber = payload.countryCode + payload.phoneNumber;
    delete payload.countryCode;

    payload.resendMode = isResend;

    if (payload.products && Array.isArray(payload.products)) {
      payload.products = payload.products.map((p: any) => ({
        description: p.description,
        quantity: Number(p.quantity),
        unitPrice: Number(p.unitPrice),
        vatApplicable: p.vatApplicable,
        linePrice: p.linePrice || 0,
      }));
    }

    payload.id = this.poId;

    return payload;
  }

  goBack(): void {
    this.router.navigate(['/home/po-form']);
  }
}
