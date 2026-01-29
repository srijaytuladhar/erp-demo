import { Component } from '@angular/core';
import {
  MatFormField, MatInput, MatLabel, MatSuffix
} from '@angular/material/input';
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
import { MatButton } from '@angular/material/button';
import { UtilService } from '../../../../service/util.service';
import { UserProfileService } from '../../../../service/user-profile.service';
import { Router } from '@angular/router';
import { MatOption, MatSelect } from '@angular/material/select';
import {
  MatDatepicker, MatDatepickerInput, MatDatepickerToggle
} from '@angular/material/datepicker';
import {CommonModule, NgForOf, NgIf} from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { HttpClientModule } from '@angular/common/http';
import { provideNativeDateAdapter } from '@angular/material/core';
import { ItemsDto } from '../../../../model/item-dto';
import { ItemsService } from '../../../../service/items.service';
import {MatAutocomplete, MatAutocompleteSelectedEvent, MatAutocompleteTrigger} from '@angular/material/autocomplete';
import {LocalTransportFareClaimDto} from '../../../../model/local-transport-fare-claim-dto';
import {AssetHandoverDto} from '../../../../model/asset-handover';

@Component({
  selector: 'app-create-asset-handover-form',
  imports: [
    MatButton,
    MatFormField,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    MatSelect,
    MatOption,
    MatIcon,
    NgForOf,
    FormsModule,
    CommonModule,
    NgIf,
    HttpClientModule,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatSuffix,
    MatAutocomplete,
    MatAutocompleteTrigger,
  ],
  templateUrl: './create-asset-handover-form.component.html',
  styleUrl: './create-asset-handover-form.component.css',
  providers: [
    provideNativeDateAdapter(),
    ItemsService,
    UtilService,
    UserProfileService,
    DialogUtilService
  ]
})
export class CreateAssetHandoverFormComponent {
  assetHandoverForm!: FormGroup;
  department: any[] = [
    { id: 1, value: 'Finance' },
    { id: 2, value: 'Operations' },
    { id: 3, value: 'People and Culture' },
    { id: 4, value: 'Information System' },
    { id: 5, value: 'Research' },
    { id: 6, value: 'Line Manager' },
    { id: 7, value: 'Finance and Ops' }
  ];

  itemList: ItemsDto[] = [];
  filteredItemLists: any[][] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private util: UtilService,
    private service: UserProfileService,
    private itemService: ItemsService,
    private dialogUtilService: DialogUtilService,
  ) {}

  ngOnInit(): void {
    this.assetHandoverForm = this.fb.group({
      name: ['', Validators.required],
      idNo: ['', null],
      department: ['', Validators.required],
      itemDetails: this.fb.array([]),
      handoverTo: [null],
      handoverDate: ['', Validators.required],
    });
    this.addItemDetails();

    this.itemService.fetchAllItems().subscribe({
      next: (res) => {
        this.itemList = res.filter(item => item.stock > 0);
        this.filteredItemLists = this.itemDetails.controls.map(() => this.itemList);
      },
      error: () => {
        this.util.toastr('Unable to fetch items', true);
      }
    });
  }

  get itemDetails(): FormArray {
    return this.assetHandoverForm.get('itemDetails') as FormArray;
  }

  addItemDetails() {
    this.itemDetails.push(this.fb.group({
      serialNumber: [''],
      particulars: ['', Validators.required],
      assetCode: [''],
      quantity: ['', Validators.required],
      remarks: ['']
    }));
    this.filteredItemLists.push(this.itemList);
  }

  removeItemDetails(i: number): void {
    this.itemDetails.removeAt(i);
    this.filteredItemLists.splice(i, 1);
  }

  filterItems(i: number) {
    const controlValue = this.getParticularControl(i).value?.toLowerCase() || '';
    this.filteredItemLists[i] = this.itemList.filter(item =>
      item.name.toLowerCase().includes(controlValue)
    );

    if (!controlValue) {
      this.itemDetails.at(i).patchValue({
        serialNumber: '',
        quantity: '',
        assetCode: '',
        remarks: ''
      });
    }
  }

  onItemSelected(event: MatAutocompleteSelectedEvent, i: number) {
    const selectedItemName = event.option.value;
    const selectedItem = this.itemList.find(item => item.name === selectedItemName);

    if (selectedItem) {
      const group = this.itemDetails.at(i);
      group.patchValue({
        serialNumber: selectedItem.serialNo ?? selectedItem.serialNo ?? '',
        quantity: selectedItem.stock
      });
    }
  }

  getParticularControl(index: number): FormControl {
    return this.itemDetails.at(index).get('particulars') as FormControl;
  }

  saveAssetHandoverForm() {
    if (this.assetHandoverForm.valid) {
      this.dialogUtilService.openSignatureDialog(
        this.assetHandoverForm,
        'handoverTo',
        false,
        null,
        false
      ).subscribe(selectedSignature => {
        if (selectedSignature) {
          const dto: AssetHandoverDto = this.assetHandoverForm.value;
          this.service.createAssetHandoverRegister(dto).subscribe({
            next: res => {
              this.util.toastr(res.message, false);
              this.assetHandoverForm.reset();
              this.goBack();
            },
            error: err => this.util.toastr(err.error.message, true),
          });
        }
      });
    }
  }


  goBack() {
    this.router.navigate(['/home/asset-handover']);
  }
}
