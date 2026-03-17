import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { StoreRequisitionDto } from '../../../model/store-requistion-dto';
import { ItemsDto } from '../../../model/item-dto';
import { ItemsService } from '../../../service/items.service';
import { UtilService } from '../../../service/util.service';
import { UsersService } from '../../../service/users.service';
import { UsersDto } from '../../../model/users-dto';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { ProjectsComponent } from '../../common/projects/projects.component';
import { MatAutocomplete, MatAutocompleteTrigger } from '@angular/material/autocomplete';

@Component({
  selector: 'app-create-store-requisition',
  imports: [HttpClientModule, ReactiveFormsModule, CommonModule, FormsModule, MatIconModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent, MatAutocomplete, MatAutocompleteTrigger],
  templateUrl: './create-store-requisition.component.html',
  styleUrl: './create-store-requisition.component.css',
  providers: [StoreRequisitionService, ItemsService, UtilService, UsersService, DialogUtilService]
})
export class CreateStoreRequisitionComponent implements OnInit {

  storeForm: FormGroup
  itemList: ItemsDto[] = [];
  userList: UsersDto[] = [];
  filteredItemLists: any[][] = [];


  get items(): FormArray {
    return this.storeForm.get('items') as FormArray;
  }

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private storeRequisitionServices: StoreRequisitionService,
    private itemService: ItemsService,
    private util: UtilService,
    private userService: UsersService,
    private dialogUtilService: DialogUtilService


  ) {
    this.storeForm = this.fb.group({
      usedProject: ['', Validators.required],
      purpose: ['', Validators.required],
      projectorAction: ['', Validators.required],
      borrowDays: [null],

      items: this.fb.array([]),
      // for assign member
      assignedTeamMember: [null]

    });
    this.addItem();
  }


  ngOnInit(): void {
    this.itemService.fetchAllItems().subscribe(
      res => {
        this.itemList = res;
        this.itemList = this.itemList.filter(item => item.stock > 0);
        this.filteredItemLists = this.items.controls.map(() => this.itemList);
      }, error => {
        this.util.toastr('Unable to fetch items', true);
      }
    );
    this.userService.fetchAllUsers('ACTIVE').subscribe(
      res => {
        this.userList = res;

      }, error => {
        this.util.toastr('Unable to fetch user', true);
      }
    );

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

  goBack() {
    this.router.navigate(['/home/store-requisition']);
  }

  saveStore() {
    if (this.storeForm.valid) {
      this.dialogUtilService.openSignatureDialog(this.storeForm, 'assignedTeamMember', false, null, false, true).subscribe(selectedSignature => {
        if (selectedSignature) {
          const newStore: StoreRequisitionDto = this.storeForm.value;
          this.storeRequisitionServices.saveStoreRequisition(newStore).subscribe(
            res => {
              this.util.toastr('Store Requisition saved successfully', false);
              this.storeForm.reset();
              this.goBack();
            },
            err => {
              this.util.toastr(err.error.message, true);
            }
          );
        }
      });
    } else {
      this.storeForm.markAllAsTouched();
      this.util.toastr('Please fill all the fields', true);
    }
  }

  addItem() {
    this.items.push(this.createdItemField());

  }
  createdItemField(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      quantity: ['', [Validators.required, Validators.min(1)]]
    });

  }

  removeItem(index: number) {
    const items = this.storeForm.get('items') as FormArray;
    if (items.length > 1) {
      items.removeAt(index);
    } else {
      this.util.toastr('At least one item is required.', true)
    }
  }

  onCategoryChange(index: number): void {
    const selectedItemName = this.items.at(index).get('name')?.value;
    const selectedItem = this.itemList.find(i => i.name === selectedItemName);

    if (selectedItem) {
      const quantityControl = this.items.at(index).get('quantity');
      quantityControl?.setValidators([
        Validators.required,
        this.quantityNotGreaterThanStock(selectedItem.stock)
      ]);
      quantityControl?.updateValueAndValidity();
    }
  }

  getNameControl(index: number): FormControl {
    return this.items.at(index).get('name') as FormControl;
  }

  quantityNotGreaterThanStock(stock: number): ValidatorFn {
    return (control: AbstractControl) => {
      const quantity = control.value;
      return quantity != null && quantity > stock
        ? { quantityExceedsStock: true }
        : null;
    };
  }

  filterItems(index: number) {
    const control = this.items.at(index).get('name');
    const value = control?.value?.toLowerCase() || '';

    this.filteredItemLists[index] = this.itemList.filter(item =>
      item.name.toLowerCase().includes(value)
    );
  }

}
