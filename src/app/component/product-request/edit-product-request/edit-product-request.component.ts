import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductFormService } from '../../../service/product-form.service';
import { UtilService } from '../../../service/util.service';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { UsersService } from '../../../service/users.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { ItemsService } from '../../../service/items.service';
import { ProjectsComponent } from '../../common/projects/projects.component';

@Component({
  selector: 'app-edit-product-request',
  standalone: true,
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
    ProjectsComponent
  ],
  templateUrl: './edit-product-request.component.html',
  styleUrls: ['./edit-product-request.component.css'],
  providers: [
    ProductFormService,
    UtilService,
    provideNativeDateAdapter(),
    UsersService,
    DialogUtilService,
    ItemsService
  ],
})
export class EditProductRequestComponent implements OnInit {

  editForm!: FormGroup;
  Id!: number;
  resendMode = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private productFormServices: ProductFormService,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
  ) {}

  ngOnInit(): void {
    // this.resendMode = localStorage.getItem('resendMode') === 'true';
    // localStorage.removeItem('resendMode');
    // console.log("Resend" + this.resendMode);

    //
    // this.route.queryParams.subscribe(queryParams => {
    //   this.resendMode = queryParams['resendMode'] === 'true';
    //   console.log("Resend:", this.resendMode);
    // });

    this.resendMode = history.state.resendMode ?? false;

    this.editForm = this.fb.group({
      id: [null],
      nameOfProject: ['', Validators.required],
      purpose: ['', Validators.required],
      dateOfRequirement: [null, Validators.required],
      budgetLine: ['', null],
      items: this.fb.array([this.createItemGroup()]),
      assignedTeamMember: [null]
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.Id = +id;
        this.loadData(this.Id);
      }
    });
  }

  // createItemGroup(): FormGroup {
  //   return this.fb.group({
  //     items: ['', Validators.required],
  //     specification: ['', Validators.required],
  //     quantity: [1, [Validators.required, Validators.min(1)]],
  //     rate: [0, [Validators.required, Validators.min(0)]]
  //   });
  // }

  createItemGroup(item?: any): FormGroup {
    return this.fb.group({
      items: [item?.items || '', Validators.required],
      specification: [item?.specification || '', Validators.required],
      quantity: [item?.quantity != null ? Number(item.quantity) : 1, [Validators.required, Validators.min(1)]],
      rate: [item?.rate != null ? Number(item.rate) : 0, [Validators.required, Validators.min(0)]],
      budgetLine: [item?.budgetLine || ''],
    });
  }

  get items(): FormArray {
    return this.editForm.get('items') as FormArray;
  }

  addProductDetails(): void {
    this.items.push(this.createItemGroup());
  }

  removeProductDetails(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }

  loadData(id: number): void {
    this.productFormServices.fetchById(id).subscribe(
      (data) => {
        this.items.clear();
        if (data.items && Array.isArray(data.items) && data.items.length > 0) {
          data.items.forEach((item: any) => {
            this.items.push(this.createItemGroup(item));
          });
        } else {
          this.items.push(this.createItemGroup());
        }

        this.editForm.patchValue({
          id: data.id,
          nameOfProject: data.nameOfProject || '',
          purpose: data.purpose || '',
          dateOfRequirement: data.dateOfRequirement ? new Date(data.dateOfRequirement) : null,
          budgetLine: data.budgetLine || '',
          assignedTeamMember: data.assignedTeamMember || null
        });
      },
      () => {
        this.util.toastr("Error fetching product request details", true);
      }
    );
  }

  // editProductRequest(): void {
  //   if (this.editForm.valid) {
  //     this.productFormServices.update(this.editForm.value).subscribe(
  //       () => {
  //         this.util.toastr("Product request updated successfully", false);
  //         this.router.navigate(['/home/pr-form']);
  //       },
  //       () => {
  //         this.util.toastr("Error updating product request", true);
  //       }
  //     );
  //   } else {
  //     this.util.toastr("Please fill all required fields", true);
  //   }
  // }

  editProductRequest(): void {
    if (!this.editForm.valid) {
      this.util.toastr("Please fill all required fields", true);
      return;
    }

    if (this.resendMode) {
      this.dialogUtilService
        .openSignatureDialog(this.editForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {
          if (!selectedSignature) return;

          const payload = this.editForm.value;
          payload.resendMode = true;
          if (payload.items && Array.isArray(payload.items)) {
            payload.items = payload.items.map((item: any) => ({
              ...item,
              quantity: Number(item.quantity),
              rate: Number(item.rate),
              budgetLine: item.budgetLine || ''
            }));
          }

          console.log('Payload sent to backend (resend):', JSON.stringify(payload, null, 2));

          this.productFormServices.update(payload).subscribe(
            () => {
              this.util.toastr("Product request resent successfully", false);
              this.router.navigate(['/home/pr-form']);
            },
            () => {
              this.util.toastr("Error resending request", true);
            }
          );
        });
      return;
    }

    const payload = this.editForm.value;

    if (payload.items && Array.isArray(payload.items)) {
      payload.items = payload.items.map((item: any) => ({
        ...item,
        quantity: Number(item.quantity),
        rate: Number(item.rate),
        budgetLine: item.budgetLine || ''
      }));
    }

    payload.resendMode = false;

    console.log('Payload sent to backend (update):', JSON.stringify(payload, null, 2));

    this.productFormServices.update(payload).subscribe(
      () => {
        this.util.toastr("Product request updated successfully", false);
        this.router.navigate(['/home/pr-form']);
      },
      () => {
        this.util.toastr("Error updating product request", true);
      }
    );
  }


  goBack(): void {
    this.router.navigate(['/home/pr-form']);
  }
}
