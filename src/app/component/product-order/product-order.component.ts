import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductOrderService } from '../../service/product-order.service';
import { ProductDto, ProductOrderFormDto } from '../../model/productOrder-dto';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { faPen, faTrash, faEye } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { UtilService } from '../../service/util.service';
import { DialogUtilService } from '../utils/dialog-util.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-product-order',
  imports: [MatIconModule, MatTooltipModule,CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule,MatBadgeModule,MatButtonModule,
    MatMenuModule,  MatCardModule],
  templateUrl: './product-order.component.html',
  styleUrl: './product-order.component.css',
  providers:[ProductOrderService,DialogUtilService]
})
export class ProductOrderComponent implements OnInit {

  productOrderList: ProductOrderFormDto[]=[];
  productOrder:FormGroup;

    faPen=faPen;
    faDelete = faTrash;
    faEye = faEye;


    constructor(
      private router:Router,
      private productOrderServices:ProductOrderService,
      private util:UtilService,
      private dialogUtilService: DialogUtilService,
    ){}

  ngOnInit(): void {
    this.productOrderServices.fetchProductOrderList().subscribe(
      res=>{
        const groupedMap=new Map<number, ProductOrderFormDto>();
        res.forEach((entry:any)=>{
          const id=entry.id;
          if(!groupedMap.has(id)){
            groupedMap.set(id,{
              id:entry.id,
              address:entry.address,
              email:entry.email,
              phoneNumber:entry.phoneNumber,
              stage: entry.stage,
              status: entry.status,
              products:[]

            });
          }
          const product: ProductDto={
            description: entry.description,
            quantity: entry.quantity,
            unitPrice: entry.unitPrice,
            linePrice: entry.linePrice,
        
          };
          groupedMap.get(id)!.products.push(product);
        });
        this.productOrderList=Array.from(groupedMap.values());
        console.log('Group Request:',this.productOrderList);
      },
      err =>{
        this.util.toastr(err.error.message,true);
      }
    );
  }
  makeRequest(){
    this.router.navigate(['/home/po-form/request' ]);
  }
  routeToView(id: number): void {
    this.router.navigate([`/home/po-form/view/${id}`]);
  }

  isAssigned(productOrder:any):boolean{
    return this.isLoggedInUser() !== productOrder.submittedById && productOrder.status === 'PENDING';
  }
   isLoggedInUser(): number {
    return Number(sessionStorage.getItem("userId"));
  }
   approveRejectAction(productOrder: ProductDto) {
      this.dialogUtilService.accept(productOrder, 'PRODUCT_ORDER').subscribe(
        result => {
          if (result) {
            this. ngOnInit();
          }
        }
      );
    }
}
