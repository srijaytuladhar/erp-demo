import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductFormService } from '../../service/product-form.service';
import { productRequestDto } from '../../model/productRequest-dto';
import { ItemsService } from '../../service/items.service';
import { ItemsDto } from '../../model/item-dto';
import { UtilService } from '../../service/util.service';

@Component({
  selector: 'app-product-request-form',
  imports: [CommonModule,HttpClientModule,FormsModule,ReactiveFormsModule],
  templateUrl: './product-request-form.component.html',
  styleUrl: './product-request-form.component.css',
  providers:[ProductFormService, ItemsService, UtilService]
})
export class ProductRequestFormComponent implements OnInit {

  productForm:FormGroup;
  itemList: ItemsDto[]=[];
  
  constructor(
    private fb:FormBuilder,
    private router:Router,
    private productFormServices:ProductFormService,
    private itemService: ItemsService,
    private util: UtilService
  ){}

  ngOnInit(): void {
    this.productForm=this.fb.group({
      itemId:[''],
      stock:[0,[Validators.required,Validators.min(1)]]
    });
    this.itemService.fetchAllItems().subscribe(
      res => {
        this.itemList = res;
        this.itemList = this.itemList.filter(item => item.stock > 0);
      }, error => {
          this.util.toastr('Unable to fetch items', true);
      }
    )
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
        this.util.toastr(res.message, false);
        this.productForm.reset();
        this.router.navigate(['/home/pr-form/view'])
      },
      err =>{
        this.util.toastr(err.error.message, true);
      }
    )
  }
  else{
    this.util.toastr('Please fill all the fields', true);
  }
}

isAdmin():string {
  return sessionStorage.getItem('role');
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
