import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
import { ProductOrderFormDto } from '../../../model/productOrder-dto';
import { Router } from '@angular/router';
import { ItemsService } from '../../../service/items.service';
import { UsersService } from '../../../service/users.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {UserProfileService} from '../../../service/user-profile.service';

@Component({
  selector: 'app-create-product-order',
  imports: [CommonModule,HttpClientModule,FormsModule,ReactiveFormsModule,MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, MatCheckboxModule],
  templateUrl: './create-product-order.component.html',
  styleUrl: './create-product-order.component.css',
  providers:[ProductOrderService,UserProfileService, UtilService,provideNativeDateAdapter(),ItemsService,UsersService,DialogUtilService]
})
export class CreateProductOrderComponent implements OnInit {
  productOrderDto:ProductOrderFormDto []=[];
  productOrderForm:FormGroup;
  vendorList: any[] = [];
  countryCodes = [
    { name: 'NEP', value: '+977' },
    { name: 'IND', value: '+91' },
  ];

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private productOrderFormServices:ProductOrderService,
    private util: UtilService,
    private userService:UsersService,
    private dialogUtilService: DialogUtilService,
    private itemService: ItemsService,
    private userProfileService:UserProfileService



  ){}
  ngOnInit(): void {
    this.productOrderForm=this.fb.group({
      possibleFrom: ['', Validators.required],
      possibleAddress: ['', Validators.required],
      possibleEmail: ['', Validators.required],
      possiblePhoneNumber: ['', Validators.required],
      possiblePanNumber: ['', Validators.required],

      vendorPanVat: ['', Validators.required],
      vendorName:['',Validators.required],
      vendorId:['',Validators.required],
      address:['',Validators.required],
      email:['',Validators.required],
      countryCode: ['', Validators.required],
      phoneNumber:['',[
        Validators.required,
        Validators.pattern(/^\d{10}$/)
      ]],
      assignedTeamMember: [null],

      products:this.fb.array([])
    });
    this.addProductOrder();
    this.fetchVendorList();

    this.productOrderForm.get('vendorId')?.valueChanges.subscribe(vendorId => {
      const selectedVendor = this.vendorList.find(v => v.id === vendorId);
      if (selectedVendor) {
        this.productOrderForm.patchValue({
          vendorName: selectedVendor.vendorName,
          vendorPanVat: selectedVendor.panNumber || selectedVendor.vatNumber,
          address: selectedVendor.vendorAddress,
          email: selectedVendor.email,
          phoneNumber: selectedVendor.mobileNumber
        });
      }
    });

    console.log(this.vendorList)
    // this.productOrderForm.reset();
  }

  fetchVendorList(): void {
    this.userProfileService.fetchVendorProfile().subscribe(
      (res: any[]) => {
        console.log('vendor');
        console.log(res);
        this.vendorList = res;
        // this.vendorList = res.filter(v => v.status === 'ACTIVE'); // optional filter
      },
      err => {
        this.util.toastr('Failed to load vendor list', true);
      }
    );
  }
  addProductOrder():void{
    const productOrderList=this.fb.group({
      description:['',Validators.required],
      quantity:['',Validators.required],
      unitPrice:['',Validators.required],
      vatApplicable: [false],
      linePrice: [{ value: 0, disabled: true }]
    });
    this.Products.push(productOrderList);
  }
  removePeoductOrder(index:number):void{
    this.Products.removeAt(index);
  }

  get Products(): FormArray{
    return this.productOrderForm.get('products') as FormArray;
  }

  saveProductOrder(){
    if(this.productOrderForm.valid){
      this.dialogUtilService.openSignatureDialogWithDepartment(this.productOrderForm, 'assignedTeamMember', false, null, false, null, ['Operations', 'Finance', 'Finance and Ops']).subscribe(selectedSignature => {
      if (selectedSignature) {
        const formValue = { ...this.productOrderForm.value };
        formValue.phoneNumber = formValue.countryCode + formValue.phoneNumber;
        delete formValue.countryCode;
        this.productOrderFormServices.createProductOrder(formValue).subscribe(
          res=>{
            this.util.toastr(res.message,false);
            this.productOrderForm.reset();
            this.goBack();
          },err =>{
            this.util.toastr(err.error.message,true);
          }
        );
      }
  });
    }
    else{
      this.util.toastr('Please fill all the fields',true);
    }
  }
  routeToView(){
    this.router.navigate(['/home/po-form/request'])
  }
  goBack(){
    this.router.navigate(['/home/po-form']);
  }

}
