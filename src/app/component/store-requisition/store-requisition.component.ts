import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatTooltipModule} from '@angular/material/tooltip';
import { StoreRequisitionService } from '../../service/store-requisition.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { StoreRequisitionDto } from '../../model/store-requistion-dto';

@Component({
  selector: 'app-store-requisition',
  imports: [MatIconModule, MatTooltipModule,CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule],
  templateUrl: './store-requisition.component.html',
  styleUrl: './store-requisition.component.css',
  providers:[StoreRequisitionService]
})
export class StoreRequisitionComponent implements OnInit {


// viewItem(storeId: number) {
//   this.selectedItem=this.storeList.find(item=>item.storeid===storeId)
// }

    // selectedItem:any=null;
    storeList:StoreRequisitionDto[]=[];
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

  routeToCreate() {
    this.router.navigate(['/home/create-store-requisition']);
  }

  routeToView() {
    this.router.navigate(['/home/store-requisition/1']);
  }
}
