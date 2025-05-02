import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StoreRequisitionDto } from '../../../model/store-requistion-dto';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { UtilService } from '../../../service/util.service';
import { LogoComponent } from "../../common/logo/logo.component";

@Component({
  selector: 'app-view-store-requisition',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, LogoComponent],
  templateUrl: './view-store-requisition.component.html',
  styleUrl: './view-store-requisition.component.css',
  providers:[StoreRequisitionService]
})
export class ViewStoreRequisitionComponent {
  storeList:StoreRequisitionDto[]=[];
  viewDto:  StoreRequisitionDto;
  selectedItem: any;
  constructor(
    private router: Router,
    public storeRequisitionServices:StoreRequisitionService,
    private util: UtilService,
    private route:ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam=this.route.snapshot.paramMap.get('id')
    this.storeRequisitionServices.fetchById(Number(idParam)).subscribe(
      res =>{
        res.items = JSON.parse(res.item);
        this.viewDto=res;
      }, err =>{
        this.util.toastr(err.error.message,true);
      }
    )
  }
  

  goBack() {
    this.router.navigate(['/home/store-requisition']);
  }
  viewItem(storeid: number) {
    this.selectedItem = this.storeList.find(item => item.id === storeid);
  }
}
