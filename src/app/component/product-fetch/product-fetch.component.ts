import { CommonModule, DatePipe } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductFormService } from '../../service/product-form.service';
import { Router } from '@angular/router';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import {MatCardModule} from '@angular/material/card';
import { ItemsService } from '../../service/items.service';
import { UtilService } from '../../service/util.service';
import {MatProgressBarModule} from '@angular/material/progress-bar';

@Component({
  selector: 'app-product-fetch',
  imports: [CommonModule,ReactiveFormsModule,HttpClientModule,FormsModule,FontAwesomeModule, MatCardModule, MatProgressBarModule],
  templateUrl: './product-fetch.component.html',
  styleUrl: './product-fetch.component.css',
  providers:[ProductFormService, UtilService, DatePipe]
})
export class ProductFetchComponent implements OnInit {
  productList:any[]=[];
  // faPen: IconProp;
  // faDelete: IconProp;

  constructor(
    public productServices:ProductFormService,
    private router:Router,
    private util: UtilService,
    private datePipe: DatePipe
  ){}
  ngOnInit(): void {
    this.productServices.fetchProductList().subscribe(
      res =>{
        this.productList=res;
      },err =>
        {
          this.util.toastr(err.error.message, true);
        }
    );
    }

    convertDate(date): string {
      return this.datePipe.transform(date, 'yyyy-MM-dd HH:mm:ss');
    }

  loadProduct(){
    this.productServices.fetchProductList().subscribe(
      (data) =>{
        this.productList=data;
      },
      (err) =>{
        console.error('Error fetcing product List: ',err);
      }
    );
  }

  handleAction(productId:number,action:string ){
    const adminAction={ id:productId,action:action };
    this.productServices.adminAction(adminAction).subscribe(
    (res) =>{
      this.util.toastr(res.message, false);
      this.loadProduct();
    },
    (err) =>{
      this.util.toastr(err.error.message, true);
    }
    );
  }

  routeToCreatePage() {
    this.router.navigate(['/home/pr-form']);
  }
  
}


