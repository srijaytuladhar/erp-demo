import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductFormService } from '../../../service/product-form.service';
import { UtilService } from '../../../service/util.service';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ProductRequestFormDto } from '../../../model/productRequestForm-dto';
import { provideNativeDateAdapter } from '@angular/material/core';
import { UsersService } from '../../../service/users.service';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { ItemsService } from '../../../service/items.service';
import { ProjectsComponent } from '../../common/projects/projects.component';

@Component({
  selector: 'app-product-request-form',
  imports: [CommonModule,HttpClientModule,FormsModule,ReactiveFormsModule,MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent],
  templateUrl: './create-product-request.component.html',
  styleUrl: './create-product-request.component.css',
  providers:[ProductFormService, UtilService,provideNativeDateAdapter(),UsersService,DialogUtilService,ItemsService],
  
})
export class CreateProductRequestComponent implements OnInit {

  productRequestDto: ProductRequestFormDto []=[];
  productForm:FormGroup;
  
  constructor(
    private fb:FormBuilder,
    private router:Router,
    private productFormServices:ProductFormService,
    private util: UtilService,
     private userService:UsersService,
    private dialogUtilService: DialogUtilService,
    private itemService: ItemsService,


  ){}

  ngOnInit(): void {
    this.productForm=this.fb.group({
      // budgetLine:['', Validators.required],
      nameOfProject:['', Validators.required],
      purpose:['',Validators.required],
      dateOfRequirement:['',Validators.required],
      items:this.fb.array([]),
      assignedTeamMember: [null]
 });
 this.addProductDetails();
 this.productForm.reset();
 
  }
saveProductRequest(){
  if(this.productForm.valid){
      this.dialogUtilService.openSignatureDialog(this.productForm, 'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {


    const formValue=this.productForm.value;
    const formattedDate = this.formatDate(new Date(formValue.dateOfRequirement));
    const newProduct:ProductRequestFormDto={
      ...formValue,
      dateOfRequirement:formattedDate 
    }
    this.productFormServices.createproductRequest(newProduct).subscribe(
      res=>{
        this.util.toastr(res.message, false);
        this.productForm.reset();
        this.goBack();
      },
      err =>{
        this.util.toastr(err.error.message, true);
      }
    );
    }
    });
  }
  else{
    this.util.toastr('Please fill all the fields', true);
  }
}


routeToView() {
  this.router.navigate(['/home/pr-form/create'])

}


goBack(){
  this.router.navigate(['/home/pr-form']);
}

get items():FormArray {
  return this.productForm.get('items') as FormArray;

}
addProductDetails():void{
  const productList=this.fb.group({
    items:['',Validators.required],
    specification:['',Validators.required],
    quantity:['', Validators.required],
    rate:['', Validators.required],  
    budgetLine:['', null]  
  });
  this.items.push(productList);
}

removeProductDetails(index: number): void {
  this.items.removeAt(index);
}

private formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = ('0' + (date.getMonth() + 1)).slice(-2);
  const day = ('0' + date.getDate()).slice(-2);
  return `${year}-${month}-${day}`;
}

}
