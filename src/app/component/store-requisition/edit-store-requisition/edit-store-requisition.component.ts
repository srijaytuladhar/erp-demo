import { Component, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemsService } from '../../../service/items.service';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { UsersService } from '../../../service/users.service';
import { UtilService } from '../../../service/util.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import {
  MatAutocomplete,
  MatAutocompleteTrigger,
} from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ProjectsComponent } from '../../common/projects/projects.component';
import { error } from 'pdf-lib';
import { ItemsDto } from '../../../model/item-dto';

@Component({
  selector: 'app-edit-store-requisition',
  imports: [
    HttpClientModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
    MatIconModule,
    ProjectsComponent,
    MatAutocomplete,
    MatAutocompleteTrigger,
  ],
  templateUrl: './edit-store-requisition.component.html',
  styleUrl: './edit-store-requisition.component.css',
  providers: [
    StoreRequisitionService,
    ItemsService,
    UtilService,
    UsersService,
    DialogUtilService,
  ],
})
export class EditStoreRequisitionComponent implements OnInit {
  storeForm!: FormGroup;
  filteredItemLists: any[][] = [];
  requisitionId!: number;
  itemList: ItemsDto[] = [];
  resendMode = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private storeService: StoreRequisitionService,
    private itemService: ItemsService,
    private util: UtilService,
    private userService: UsersService,
    private dialogUtilService: DialogUtilService
  ) { }

  ngOnInit(): void {

    this.resendMode = history.state.resendMode ?? false;
    console.log("resend mode" + this.resendMode);
    this.initForm();
    this.itemService.fetchAllItems().subscribe(
      (res) => {
        this.itemList = res;
        this.itemList = this.itemList.filter((item) => item.stock > 0);
        this.filteredItemLists = this.items.controls.map(() => this.itemList);
      },
      (error) => {
        this.util.toastr('Unable to fetch items', true);
      }
    );
    // Get ID from route
    this.requisitionId = +this.route.snapshot.paramMap.get('id')!;
    if (this.requisitionId) {
      this.loadRequisitionData(this.requisitionId);
    }

    this.storeForm.get('projectorAction')?.valueChanges.subscribe(value => {
      const borrowDaysControl = this.storeForm.get('borrowDays');
      if (value === 'Borrow') {
        borrowDaysControl?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        borrowDaysControl?.clearValidators();
        borrowDaysControl?.setValue(null);
      }
      borrowDaysControl?.updateValueAndValidity();
    });
  }

  initForm() {
    this.storeForm = this.fb.group({
      usedProject: [{ value: '', disabled: false }, Validators.required],
      purpose: ['', Validators.required],
      projectorAction: ['', Validators.required],
      borrowDays: [null],
      items: this.fb.array([]),
    });
  }

  get items(): FormArray {
    return this.storeForm.get('items') as FormArray;
  }

  addItem(itemData?: any) {
    const itemGroup = this.fb.group({
      name: [itemData?.name || '', Validators.required],
      quantity: [
        itemData?.quantity || '',
        [Validators.required, Validators.min(1)],
      ],
    });
    this.items.push(itemGroup);
    this.filteredItemLists.push([]); // maintain filtered array consistency
  }

  removeItem(index: number) {
    this.items.removeAt(index);
    this.filteredItemLists.splice(index, 1);
  }

  getNameControl(index: number): FormControl {
    return this.items.at(index).get('name') as FormControl;
  }

  filterItems(index: number) {
    const control = this.items.at(index).get('name');
    const value = control?.value?.toLowerCase() || '';

    this.filteredItemLists[index] = this.itemList.filter((item) =>
      item.name.toLowerCase().includes(value)
    );
  }

  onCategoryChange(index: number) {
    // Handle autocomplete select event
    const control = this.items.at(index);
    const nameCtrl = control.get('name') as FormControl;
    const quantityCtrl = control.get('quantity') as FormControl;

    const selectedItem = this.itemList.find(
      (item) => item.name.toLowerCase() === nameCtrl.value.toLowerCase()
    );

    if (selectedItem) {
      const availableQty = selectedItem.stock;
      control.get('available')?.setValue(availableQty);

      // Reset existing validators and apply new max constraint
      quantityCtrl.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(availableQty),
      ]);
      quantityCtrl.updateValueAndValidity();
    }
  }

  loadRequisitionData(id: number) {
    this.storeService.fetchById(id).subscribe((data: any) => {
      this.storeForm.patchValue({
        usedProject: data.usedProject,
        purpose: data.purpose,
        projectorAction: data.projectorAction || '',
        borrowDays: data.borrowDays || null,
      });

      this.items.clear();

      data.items.forEach((item: any, i: number) => {
        this.addItem(item);

        // after adding, trigger category logic so validators apply
        const index = this.items.length - 1;
        this.onCategoryChange(index);
      });
    });
  }

  updateStore() {
    if (this.storeForm.invalid) return;
    console.log(this.storeForm.getRawValue());
    const updatedData = this.storeForm.getRawValue(); // getRawValue to include disabled fields
    updatedData.resendMode = this.resendMode;
    this.storeService
      .editStoreRequisition(updatedData, this.requisitionId)
      .subscribe(
        (res) => {
          this.util.toastr(res.message, false);
          this.goBack();
        },
        (err) => {
          this.util.toastr(err.error.message, true);
        }
      );
    // this.storeService
    //   .updateRequisition(this.requisitionId, updatedData)
    //   .subscribe(() => {
    //     alert('Requisition updated successfully!');
    //     this.router.navigate(['/store-requisition']);
    //   });
  }

  goBack() {
    this.router.navigate(['/home/store-requisition']);
  }
}
