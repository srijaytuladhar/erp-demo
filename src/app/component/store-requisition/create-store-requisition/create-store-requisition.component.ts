import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StoreRequisitionComponent } from '../store-requisition.component';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { StoreRequisitionDto } from '../../../model/store-requistion-dto';

@Component({
  selector: 'app-create-store-requisition',
  imports: [HttpClientModule,ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './create-store-requisition.component.html',
  styleUrl: './create-store-requisition.component.css',
  providers:[StoreRequisitionService]
})
export class CreateStoreRequisitionComponent {

  storeForm:FormGroup
 

  get items(): FormArray{
    return this.storeForm.get('items') as FormArray;
  }
  constructor(
    private fb:FormBuilder,
    private router: Router,
    private storeRequisitionServices:StoreRequisitionService

  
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
      items:this.fb.array([this.createdItemField()]),
      quantity:['', Validators.required]

    });
  }
  createdItemField():FormGroup{
    return this.fb.group({
      itemName:['',Validators.required],
      quantity:['',Validators.required]
    });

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
        console.log('Error Response:',err)
        alert(err.error?.message || 'An error occure while saving');
      }
    )
  }
  else{
    alert(' Please  completely fill mention fiels');
  }
}
  
  route() {
    this.router.navigate(['/home/store-requisition']);
  }

  addItem(){
    this.items.push(this.createdItemField.length);
  }
  removeItem(index:number){
    if(this.items.length >1){
      this.items.removeAt(index)
    }
  }
}
