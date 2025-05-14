import { Component, OnInit } from '@angular/core';
import { ProductFormService } from '../../../service/product-form.service';
import { UtilService } from '../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ProductRequestFormDto } from '../../../model/productRequestForm-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { LogoComponent } from "../../common/logo/logo.component";
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';

@Component({
  selector: 'app-view-product-request',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, LogoComponent],
  templateUrl: './view-product-request.component.html',
  styleUrl: './view-product-request.component.css',
  providers:[ProductFormService,UtilService],
})
export class ViewProductRequestComponent implements OnInit {

  productRequest: ProductRequestFormDto;
  productRequestList:ProductRequestFormDto [] = [];


  constructor(
    private router:Router,
    private route:ActivatedRoute,
    private util:UtilService,
    private productRequestServices:ProductFormService
  ){}

  progressMap = StageProgressUtil.progressMap;

 ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.productRequestServices.fetchById(Number(idParam)).subscribe(
      res =>{
        this.productRequest=res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      }, err =>{
        this.util.toastr(err.error.message,true);
      }
    )
  }

  goBack(){
    this.router.navigate(['/home/pr-form']);
  }

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    console.log(this.progressMap)
    return this.progressMap[index].rejected;
  }
  
}
