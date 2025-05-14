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
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-store-requisition',
  imports: [MatIconModule, MatTooltipModule,CommonModule,HttpClientModule,ReactiveFormsModule,FontAwesomeModule,MatBadgeModule,MatButtonModule,
    MatMenuModule,  MatCardModule
  ],
  templateUrl: './store-requisition.component.html',
  styleUrl: './store-requisition.component.css',
  providers:[StoreRequisitionService]
})
export class StoreRequisitionComponent implements OnInit {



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

  routeToView(id:number) {
    this.router.navigate(['/home/store-requisition/',id]);
  }
}
