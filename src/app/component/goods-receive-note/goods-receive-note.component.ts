
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, NgIfContext } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { GoodsReceiveNoteService } from '../../service/goods-receive-note.service';
import { UtilService } from '../../service/util.service';
import { UsersDto } from '../../model/users-dto';
import { UsersService } from '../../service/users.service';
import { faPen, faTrash, faEye } from '@fortawesome/free-solid-svg-icons';
import { ProductOrderFormDto, ProductDto } from '../../model/productOrder-dto';
import { ProductOrderService } from '../../service/product-order.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GoodsReciveNoteDto } from '../../model/goodsReceive-dto';

@Component({
  selector: 'app-goods-receive-note',
  standalone: true,
  // imports: [CommonModule,HttpClientModule,ReactiveFormsModule,FormsModule,FontAwesomeModule,MatCardModule,MatProgressBarModule],
  imports: [CommonModule, HttpClientModule, FontAwesomeModule, MatCardModule, MatButtonModule, MatIconModule],

  templateUrl: './goods-receive-note.component.html',
  styleUrl: './goods-receive-note.component.css',
  providers:[GoodsReceiveNoteService,UsersService, ProductOrderService]
})
export class GoodsReceiveNoteComponent implements OnInit {
   productOrderList: GoodsReciveNoteDto[]=[];
    productOrder:FormGroup;
  
      faPen=faPen;
      faDelete = faTrash;
      faEye = faEye;
  
  
      constructor(
        private router:Router,
        private productOrderServices:GoodsReceiveNoteService,
        private util:UtilService
      ){}
  
    ngOnInit(): void {
      this.productOrderServices.fetchProductOrderList().subscribe(
        res=>{
          const groupedMap=new Map<number, GoodsReciveNoteDto>();
          res.forEach((entry:any)=>{
            const id=entry.id;
            if(!groupedMap.has(id)){
              groupedMap.set(id,{
                id:entry.id,
                vendorName: entry.vendorName,
                vendorPanVat: entry.vendorPanVat,
                address:entry.address,
                email:entry.email,
                phoneNumber:entry.phoneNumber,
                products:[]
  
              });
            }
            const product: ProductDto={
              description: entry.description,
              quantity: entry.quantity,
              unitPrice: entry.unitPrice,
              linePrice: entry.linePrice,
              vatAmount: entry.vatAmount
          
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
    // makeRequest(){
    //   this.router.navigate([ '/home/grn-form/request' ]);
    // }
    routeToView(id: number): void {
      this.router.navigate([`/home/grn-form/view/${id}`]);
    }
  
}
