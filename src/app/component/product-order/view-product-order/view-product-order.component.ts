import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductOrderService } from '../../../service/product-order.service';
import {
  ProductDto,
  ProductOrderFormDto,
} from '../../../model/productOrder-dto';
import { Router, ActivatedRoute } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { AmountUtilService } from '../../utils/amount-utils/amount-util.service';
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { PdfDownloadComponent } from '../../utils/pdf-utils/pdf-download/pdf-download.component';
import { LogoViewComponent } from '../../common/logo/logo-view.component';
import { FeatureConstant } from '../../../config/feature-constant';
import { AssignMemberComponent } from "../../common/assign-member/assign-member.component";

@Component({
  selector: 'app-view-product-order',
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    MatButtonModule,
    PdfDownloadComponent,
    LogoViewComponent,
    AssignMemberComponent
],
  templateUrl: './view-product-order.component.html',
  styleUrl: './view-product-order.component.css',
  providers: [ProductOrderService, DialogUtilService],
})
export class ViewProductOrderComponent implements OnInit {
  productOrderList: ProductOrderFormDto[] = [];
  viewDto: ProductOrderFormDto = new ProductOrderFormDto();
  selectedProduct: any;
  assigneeForm: FormGroup;

  constructor(
    private router: Router,
    public productOrderServices: ProductOrderService,
    private util: UtilService,
    private route: ActivatedRoute,
    private dialogUtilService: DialogUtilService,
    private amountUtil: AmountUtilService,
    private fb: FormBuilder
  ) {
    this.assigneeForm = this.fb.group({
      assignedTo: [''],
    });
  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }

  isSame(): boolean {
    return (
      this.assigneeForm.get('assignedTo').value ===
      this.viewDto.assignedTeamMember
    );
  }
  change() {
    this.util
      .updateAssignee(
        this.route.snapshot.paramMap.get('id'),
        this.assigneeForm.get('assignedTo').value,
        FeatureConstant.PRODUCT_ORDER
      )
      .subscribe(
        (res) => {
          this.util.toastr(res.message, false);
          this.fetchAll();
        },
        (err) => {
          this.util.toastr(err.error.message, true);
        }
      );
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.productOrderServices.fetchById(Number(idParam)).subscribe(
      (res) => {
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.viewDto = res;
        this.viewDto.amountWords = this.amountUtil.amountInWords(
          this.viewDto.grandTotal,
          false
        );
        this.progressMap = StageProgressUtil.progessUpdate(
          res.stage,
          res.status,
          this.progressMap
        );
      },
      (err) => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/po-form']);
  }
  viewProduct(id: number) {
    this.selectedProduct = this.productOrderList.find(
      (product) => product.id === id
    );
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index): boolean {
    return this.progressMap[index].rejected;
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem('userId'));
  }

  isAssignedUser(productOrder: ProductOrderFormDto): boolean {
    return (
      this.isLoggedInUser() !== productOrder.submittedById &&
      this.isLoggedInUser() === productOrder.assignedTeamMember &&
      productOrder.status === 'PENDING'
    );
  }

  approveRejectAction(eventReport: ProductOrderFormDto) {
    this.dialogUtilService
      .accept(eventReport, 'PRODUCT_ORDER')
      .subscribe((result) => {
        if (result) {
          this.fetchAll();
        }
      });
  }
}
