import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { GoodsReciveNoteDto } from '../../../model/goodsReceive-dto';
import { UtilService } from '../../../service/util.service';
import { GoodsReceiveNoteService } from '../../../service/goods-receive-note.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AmountUtilService } from '../../utils/amount-utils/amount-util.service';
import { PdfDownloadComponent } from '../../utils/pdf-utils/pdf-download/pdf-download.component';
import { LogoViewComponent } from "../../common/logo/logo-view.component";

@Component({
  selector: 'app-view-goods-recive-note',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, LogoViewComponent],
  templateUrl: './view-goods-recive-note.component.html',
  styleUrl: './view-goods-recive-note.component.css',
  providers:[GoodsReceiveNoteService]
})
export class ViewGoodsReciveNoteComponent implements OnInit {
  productOrderList:GoodsReciveNoteDto[]=[];
  viewDto: GoodsReciveNoteDto = new GoodsReciveNoteDto(); 
  selectedProduct:any;

  constructor(
    private router: Router,
    public productOrderServices:GoodsReceiveNoteService,
    private util: UtilService,
    private route:ActivatedRoute,
    private amountUtil: AmountUtilService
  ) {}
  
  ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.productOrderServices.fetchById(Number(idParam)).subscribe(
      res=>{

        this.viewDto=res;
        this.viewDto.amountWords = this.amountUtil.amountInWords(this.viewDto.grandTotal, false);
      },err=>{
        this.util.toastr(err.error.message,true);
      }
    );
  }

  goBack(){
    this.router.navigate(['/home/grn-form']);
  }
  viewProduct(id:number){
    this.selectedProduct=this.productOrderList.find(product=>product.id === id);
  }

}
