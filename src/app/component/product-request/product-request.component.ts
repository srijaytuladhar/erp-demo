import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductFormService } from '../../service/product-form.service';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { UtilService } from '../../service/util.service';
import { ItemsDto, ProductRequestFormDto } from '../../model/productRequestForm-dto';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { ReactiveFormsModule } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DialogUtilService } from '../utils/dialog-util.service';
import { LoadingPageComponent } from "../common/loading-page/loading-page.component";
@Component({
  selector: 'app-product-request',
  imports: [MatIconModule, MatTooltipModule, CommonModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, MatBadgeModule, MatButtonModule,
    MatMenuModule, MatCardModule, LoadingPageComponent],
  templateUrl: './product-request.component.html',
  styleUrl: './product-request.component.css',
  providers:[ProductFormService, DialogUtilService]
})
export class ProductRequestComponent implements OnInit {

  productRequestList:ProductRequestFormDto [] = [];
  productRequest: ProductRequestFormDto;

  faPen=faPen;
  faDelete = faTrash;
  faEye = faEye;
  isLoading = true;
  constructor(
    private router:Router,
    private productRequestServices:ProductFormService,
    private util:UtilService,
    private dialogUtilService: DialogUtilService
  ){}

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    this.isLoading = true;
    this.productRequestServices.fetchProductList().subscribe(
      res => {
        const groupedMap = new Map<number, ProductRequestFormDto>();

        res.forEach((entry: any) => {
          const id = entry.id;

          if (!groupedMap.has(id)) {
            groupedMap.set(id, {
              id: entry.id,
              requestedBy: entry.requestedBy,
              nameOfProject: entry.nameOfProject,
              purpose: entry.purpose,
              dateOfRequirement: entry.dateOfRequirement,
              stage: entry.stage,
              status:entry.status,
              submittedById: entry.submittedById,
              assignedTeamMember: entry.assignedTeamMember,
              items: []
            });
          }
          const item: ItemsDto = {
            items: entry.items,
            specification: entry.specification,
            quantity: entry.quantity,
            rate: entry.rate,
            totalAmount: entry.totalAmount,
            budgetLine: entry.budgetLine,
            requestedBy: entry.requestedBy
          };

          groupedMap.get(id)!.items.push(item);
        });

        this.productRequestList = Array.from(groupedMap.values());
        this.isLoading = false;
      },
      err => {
        this.util.toastr(err.error.message, true);
        this.isLoading = false;
      }
    );
  }

  round(amount) {
    return Number(amount.toFixed(2)).toString;
  }

  makeRequest(){
    this.router.navigate([ '/home/pr-form/request' ]);
  }

  routeToView(id: number): void {
    this.router.navigate([`/home/pr-form/view/${id}`]);
  }

  approveRejectAction(productRequestDto: ProductRequestFormDto) {
    this.dialogUtilService.accept(productRequestDto, 'PRODUCT_REQUEST').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssigned(productRequest: ProductRequestFormDto): boolean {
    return this.isLoggedInUser() === productRequest.assignedTeamMember && productRequest.status === 'PENDING';
  }

  deleteAction(id: number) {
    this.dialogUtilService.openDeleteDialog(id, 'PRODUCT_REQUEST').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }


  pendingStatus(request: ProductRequestFormDto) {
    return this.isLoggedInUser() === request.submittedById && !['APPROVED', 'REJECTED'].includes(request.status);
  }

  editAction(id: number) {
    this.router.navigate(['/home/pr-form/edit', id]);
  }

  rejectStatus(request: ProductRequestFormDto) {
    return this.isLoggedInUser() === request.submittedById && request.status === 'REJECTED';

  }

  resendAction(id: number) {
    this.router.navigate(['/home/pr-form/edit', id], {
      state: { resendMode: true }
    });
  }

  // resendAction(id: number) {
  //   localStorage.setItem('resendMode', 'true');
  //   this.router.navigate(['/home/pr-form/edit', id]);
  // }
}
