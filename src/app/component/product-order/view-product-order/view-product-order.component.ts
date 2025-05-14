import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductOrderService } from '../../../service/product-order.service';
import { ProductOrderFormDto } from '../../../model/productOrder-dto';
import { Router, ActivatedRoute } from '@angular/router';
import { UtilService } from '../../../service/util.service';
import { LogoComponent } from "../../common/logo/logo.component";
import { AmountUtilService } from '../../utils/amount-utils/amount-util.service';
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';

@Component({
  selector: 'app-view-product-order',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, LogoComponent],
  templateUrl: './view-product-order.component.html',
  styleUrl: './view-product-order.component.css',
  providers:[ProductOrderService]
})
export class ViewProductOrderComponent implements OnInit {

  productOrderList:ProductOrderFormDto[]=[];
  viewDto: ProductOrderFormDto = new ProductOrderFormDto(); 
  selectedProduct:any;

  constructor(
    private router: Router,
    public productOrderServices:ProductOrderService,
    private util: UtilService,
    private route:ActivatedRoute,
    private amountUtil: AmountUtilService
  ) {}

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.productOrderServices.fetchById(Number(idParam)).subscribe(
      res=>{

        this.viewDto=res;
        this.viewDto.amountWords = this.amountUtil.amountInWords(this.viewDto.grandTotal, false)
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err=>{
        this.util.toastr(err.error.message,true);
      }
    );
  }

  goBack(){
    this.router.navigate(['/home/po-form']);
  }
  viewProduct(id:number){
    this.selectedProduct=this.productOrderList.find(product=>product.id === id);
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    console.log(this.progressMap)
    return this.progressMap[index].rejected;
  }
}
