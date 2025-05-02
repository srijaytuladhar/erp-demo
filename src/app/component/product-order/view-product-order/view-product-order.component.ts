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

@Component({
  selector: 'app-view-product-order',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, LogoComponent],
  templateUrl: './view-product-order.component.html',
  styleUrl: './view-product-order.component.css',
  providers:[ProductOrderService]
})
export class ViewProductOrderComponent implements OnInit {

  productOrderList:ProductOrderFormDto[]=[];
  // viewDto:ProductOrderFormDto;
  viewDto: ProductOrderFormDto = new ProductOrderFormDto(); 
  selectedProduct:any;

  constructor(
    private router: Router,
    public productOrderServices:ProductOrderService,
    private util: UtilService,
    private route:ActivatedRoute
  ) {}
  ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.productOrderServices.fetchById(Number(idParam)).subscribe(
      res=>{

        this.viewDto=res;
        this.viewDto.amountWords=this.convertNumberToWords(this.viewDto.grandTotal);
      },err=>{
        this.util.toastr(err.error.message,true);
      }
    );
  }



  
  // Method to convert numbers to words
  convertNumberToWords(amount: number): string {
    const ones = [
      '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
      'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'
    ];

    const tens = [
      '', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'
    ];

    const thousands = ['', 'thousand', 'million', 'billion'];

    let words = '';
    let num = Math.floor(amount);

    if (num === 0) {
      return 'zero';
    }

    let i = 0;

    while (num > 0) {
      if (num % 1000 !== 0) {
        words = this.convertBelowThousand(num % 1000, ones, tens) + thousands[i] + ' ' + words;
      }
      num = Math.floor(num / 1000);
      i++;
    }

    return words.trim();
  }

  convertBelowThousand(num: number, ones: string[], tens: string[]): string {
    let str = '';

    if (num > 99) {
      str += ones[Math.floor(num / 100)] + ' hundred ';
      num %= 100;
    }

    if (num > 19) {
      str += tens[Math.floor(num / 10)] + ' ';
      num %= 10;
    }

    str += ones[num];

    return str.trim();
  }




  goBack(){
    this.router.navigate(['/home/po-form']);
  }
  viewProduct(id:number){
    this.selectedProduct=this.productOrderList.find(product=>product.id === id);
  }

}
