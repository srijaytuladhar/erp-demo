import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductFormService } from '../../service/product-form.service';
import { productRequestDto } from '../../model/productRequest-dto';

@Component({
  selector: 'app-product-request-form',
  imports: [CommonModule,HttpClientModule,FormsModule,ReactiveFormsModule],
  templateUrl: './product-request-form.component.html',
  styleUrl: './product-request-form.component.css',
  providers:[ProductFormService]
})
export class ProductRequestFormComponent {

  productForm:FormGroup;
  itemList: any[]=[];
  itemService: any;

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private productFormServices:ProductFormService
  ){
    this.productForm=this.fb.group({
      itemId:[null],
      stock:[0,[Validators.required,Validators.min(1)]]
    });
  }

  goBack(){
    this.router.navigate(['/home/pr-form'])
  }

saveProduct(){
  if(this.productForm.valid){
    const newProduct:productRequestDto=this.productForm.value;
    this.productFormServices.createproductRequest(newProduct).subscribe(
      res=>{
        console.log(res);
        alert("succesfully requested")
        this.productForm.reset();
      },
      err =>{
        console.log(err)
        alert(err.error.message);
      }
    )
  }
  else{
    alert("Please fill all the fields");
  }
}

routeToView() {
  this.router.navigate(['/home/pr-form/view'])

}

// add new for dropdown
// fetchItems(){
//   this.itemService.getItems().subscribe(
//     (data) =>{
//       this.itemList=data;
//     },
//     (error) =>{
//       console.error('Error fetching items: ',error);
//     }
//   )
// }

}
