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

 ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.productRequestServices.fetchById(Number(idParam)).subscribe(
      res =>{
        this.productRequest=res;
      }, err =>{
        this.util.toastr(err.error.message,true);
      }
    )
  }

goBack(){
  this.router.navigate(['/home/pr-form']);
}
  
}
