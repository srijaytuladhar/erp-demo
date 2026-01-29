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
import {MatDialog} from '@angular/material/dialog';
import {DialogComponent} from '../utils/dialog/dialog.component';
import {ProductRequestFormDto} from '../../model/productRequestForm-dto';

@Component({
  selector: 'app-product-order',
  imports: [MatIconModule, MatTooltipModule,CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule,MatBadgeModule,MatButtonModule,
    MatMenuModule,  MatCardModule],
  templateUrl: './product-order.component.html',
  styleUrl: './product-order.component.css',
  providers:[ProductOrderService, DialogUtilService]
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
    private dialog: MatDialog
  ){}

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.productOrderServices.fetchProductOrderList().subscribe(
      res=>{
        console.log(res)
        const groupedMap=new Map<number, ProductOrderFormDto>();
        res.forEach((entry:any)=>{
          const id=entry.id;
          if(!groupedMap.has(id)){
            groupedMap.set(id,{
              id:entry.id,
              possibleFrom: entry.possibleFrom,
              possibleAddress: entry.possibleAddress,
              possiblePanNumber: entry.possiblePanNumber,
              possibleEmail: entry.possibleEmail,
              possiblePhoneNumber: entry.possiblePhoneNumber,
              vendorName: entry.vendorName,
              vendorPanVat:entry.vendorPanVat,
              address:entry.address,
              email:entry.email,
              phoneNumber:entry.phoneNumber,
              stage: entry.stage,
              status: entry.status,
              assignedTeamMember: entry.assignedTeamMember,
              submittedById: entry.submittedById,
              grandTotal: entry.grandTotal,
              proceededToGrn: entry.proceededToGrn,
              products:[],
              department:[],
              resendMode:entry.resendMode,
            });
          }
          const product: ProductDto={
            description: entry.description,
            quantity: entry.quantity,
            unitPrice: entry.unitPrice,
            linePrice: entry.linePrice,
            vatAmount: entry.vatAmount,
          };
          groupedMap.get(id)!.products.push(product);
        });
        this.productOrderList=Array.from(groupedMap.values());
      },
      err =>{
        this.util.toastr(err.error.message,true);
      }
    );
  }

  round(amount) {
    return Number(amount.toFixed(2));
  }

  makeRequest(){
    this.router.navigate(['/home/po-form/request' ]);
  }
  routeToView(id: number): void {
    this.router.navigate([`/home/po-form/view/${id}`]);
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(productOrder: ProductOrderFormDto): boolean {
    return this.isLoggedInUser() === productOrder.assignedTeamMember && productOrder.status === 'PENDING';
  }

  approveRejectAction(productOrder: ProductOrderFormDto) {
    productOrder.department = ['Operations', 'Finance' , 'Finance and Ops'];
    this.dialogUtilService.accept(productOrder, 'PRODUCT_ORDER').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'PRODUCT_ORDER').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  proceedToGrn(request: ProductOrderFormDto) {
    const dialogRef = this.dialog.open(DialogComponent, {
      data: {
        title: 'Confirm',
        message: 'Do you want to create Good Receive Note?'
      }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.productOrderServices.createGrn(request.id).subscribe(
          res => {
            this.util.toastr("Successfully created GRN.", false);
          },
          err => {
            this.util.toastr("Error", true);
          }
        );
      }
    });
  }

  isApproved(productOrder: ProductOrderFormDto): boolean {
    console.log(localStorage.getItem('department') === 'Operations',
      productOrder.status === 'APPROVED', productOrder.proceededToGrn, productOrder)
    return (
      (localStorage.getItem('department') === 'Operations' || localStorage.getItem('department') === 'Finance' || localStorage.getItem('department')=== 'Finance and Ops') &&
      productOrder.status === 'APPROVED' && productOrder.proceededToGrn !== true
    );
  }

  pendingStatus(request: ProductOrderFormDto) {
    return this.isLoggedInUser() === request.submittedById && !['APPROVED', 'REJECTED'].includes(request.status);
  }

  editAction(id: number) {
    this.router.navigate(['/home/po-form/edit', id]);
  }

  rejectStatus(request: ProductOrderFormDto) {
    return this.isLoggedInUser() === request.submittedById && request.status === 'REJECTED';
  }

  resendAction(id: number) {
    this.router.navigate(['/home/po-form/edit', id], {
      state: { resendMode: true }
    });
  }
}
