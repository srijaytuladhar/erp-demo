import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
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
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-create-store-requisition',
  imports: [HttpClientModule,ReactiveFormsModule,CommonModule,FormsModule, MatIconModule],
  templateUrl: './create-store-requisition.component.html',
  styleUrl: './create-store-requisition.component.css',
  providers:[StoreRequisitionService,ItemsService,UtilService,UsersService]
})
export class CreateStoreRequisitionComponent implements OnInit{

  storeForm:FormGroup
  itemList: ItemsDto[]=[];
  userList:UsersDto[]=[];
    // i: number;
 

  get items(): FormArray{
    return this.storeForm.get('items') as FormArray;
  }
  
  constructor(
    private fb:FormBuilder,
    private router: Router,
    private storeRequisitionServices:StoreRequisitionService,
    private itemService: ItemsService,
    private util: UtilService,
    private userService:UsersService

  
  ) {
    this.storeForm=this.fb.group({
      usedProject:['',Validators.required],
      purpose:['',Validators.required],
      requestedBy:['',Validators.required],
      requestedDate:['',Validators.required],
      issuedBy:['',Validators.required],
      issueDate:['',Validators.required],
      receiveBy:['',Validators.required],
      receiveDate:['',Validators.required],
      items:this.fb.array([])
      // quantity:['', Validators.required]

    });
    this.addItem();
    }


  ngOnInit(): void {
    this.itemService.fetchAllItems().subscribe(
      res => {
        this.itemList = res;
        this.itemList = this.itemList.filter(item => item.stock > 0);
      }, error => {
          this.util.toastr('Unable to fetch items', true);
      }
    );
    this.userService.fetchAllUsers().subscribe(
      res=>{
        this.userList=res;

      }, error=>{
        this.util.toastr('Unable to fetch user', true);
      }
    );
  }


  
  goBack(){
    this.router.navigate(['/home/store-requision']);
  }

saveStore(){
  if(this.storeForm.valid){
    const newStore:StoreRequisitionDto=this.storeForm.value;
    this.storeRequisitionServices.saveStoreRequisition(newStore).subscribe(
      res=>{
        alert('Sucessfully create Store')
        this.storeForm.reset();
      }, err=>{
        this.util.toastr(err.error.message, true);
      }
    )
  }
  else{
    this.storeForm.markAllAsTouched();
    console.log('form validation errors: ', this.storeForm.errors);
    console.log('Form values:',this.storeForm.errors);
      this.util.toastr('Please fill all the fields', true);
  }
}
  
  route() {
    this.router.navigate(['/home/store-requisition']);
  }

  addItem(){
    this.items.push(this.createdItemField());
    // (this.storeForm.get('items') as FormArray).push(this. createdItemField());

  }
  createdItemField():FormGroup{
    return this.fb.group({
      id:['',Validators.required],
      quantity:['',[Validators.required,Validators.min(1)]]
    });

  }

  removeItem(index:number){
    // if(this.items.length >1){
    //   this.items.removeAt(index)
    // }
    const items = this.storeForm.get('items') as FormArray;
    if (items.length > 1) {
      items.removeAt(index);
    } else {
      alert('At least one item is required.');
    }
  }
  
}
