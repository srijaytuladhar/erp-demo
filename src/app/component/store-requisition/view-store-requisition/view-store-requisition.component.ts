import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { StoreRequisitionDto } from '../../../model/store-requistion-dto';
import { StoreRequisitionService } from '../../../service/store-requisition.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'app-view-store-requisition',
  imports: [CommonModule,FormsModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule],
  templateUrl: './view-store-requisition.component.html',
  styleUrl: './view-store-requisition.component.css',
  providers:[StoreRequisitionService]
})
export class ViewStoreRequisitionComponent {
  storeList:StoreRequisitionDto[]=[];
  selectedItem: any;
  constructor(
    private router: Router,
    public storeRequisitionServices:StoreRequisitionService
  ) {

  }
  ngOnInit(): void {
    this.storeRequisitionServices.fetchAllStore().subscribe(
      res =>{
        this.storeList=res;
      },err =>{

      }

    );
    
  }
  

  route() {
    this.router.navigate(['/home/store-requisition']);
  }
  viewItem(storeid: number) {
    this.selectedItem = this.storeList.find(item => item.storeid === storeid);
  }
}
