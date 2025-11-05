import { Component, OnInit } from '@angular/core';
import { ProductFormService } from '../../../service/product-form.service';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductRequestFormDto } from '../../../model/productRequestForm-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../utils/dialog-util.service';
import { MatButtonModule } from '@angular/material/button';
import { PdfDownloadComponent } from '../../utils/pdf-utils/pdf-download/pdf-download.component';
import { LogoViewComponent } from '../../common/logo/logo-view.component';
import { FeatureConstant } from '../../../config/feature-constant';
import { AssignMemberComponent } from '../../common/assign-member/assign-member.component';

@Component({
  selector: 'app-view-product-request',
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FontAwesomeModule,
    MatButtonModule,
    PdfDownloadComponent,
    LogoViewComponent,
    AssignMemberComponent,
  ],
  templateUrl: './view-product-request.component.html',
  styleUrl: './view-product-request.component.css',
  providers: [ProductFormService, UtilService, DialogUtilService],
})
export class ViewProductRequestComponent implements OnInit {
  productRequest: ProductRequestFormDto = new ProductRequestFormDto();
  assigneeForm: FormGroup;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private util: UtilService,
    private dialogUtilService: DialogUtilService,
    private productRequestServices: ProductFormService,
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
      this.productRequest.assignedTeamMember
    );
  }
  change() {
    this.util
      .updateAssignee(
        this.route.snapshot.paramMap.get('id'),
        this.assigneeForm.get('assignedTo').value,
        FeatureConstant.PRODUCT_REQUEST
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
    this.productRequestServices.fetchById(Number(idParam)).subscribe(
      (res) => {
        this.assigneeForm.get('assignedTo')?.setValue(res.assignedTeamMember);
        this.productRequest = res;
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
    this.router.navigate(['/home/pr-form']);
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

  isAssignedUser(productRequest: ProductRequestFormDto): boolean {
    return (
      // this.isLoggedInUser() !== productRequest.submittedById &&
      this.isLoggedInUser() === productRequest.assignedTeamMember &&
      productRequest.status === 'PENDING'
    );
  }

  approveRejectAction(productRequest: ProductRequestFormDto) {
    console.log(productRequest);
    this.dialogUtilService
      .accept(productRequest, 'PRODUCT_REQUEST')
      .subscribe((result) => {
        if (result) {
          this.fetchAll();
        }
      });
  }

  get totalQuantity(): number {
    return this.productRequest.items.reduce(
      (sum, item) => sum + (Number(item.quantity) || 0),
      0
    );
  }

  get grandTotalAmount(): number {
    return this.productRequest.items.reduce(
      (sum, item) => sum + (Number(item.totalAmount) || 0),
      0
    );
  }
}
