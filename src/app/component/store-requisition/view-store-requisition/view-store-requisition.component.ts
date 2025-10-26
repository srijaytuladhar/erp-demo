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
import { DialogUtilService } from '../../utils/dialog-util.service';
import { StageProgressUtil } from '../../common/stage-progress/stage-progress-util';
import { PdfDownloadComponent } from '../../utils/pdf-utils/pdf-download/pdf-download.component';
import { MatButtonModule } from '@angular/material/button';
import { LogoViewComponent } from "../../common/logo/logo-view.component";

@Component({
  selector: 'app-view-store-requisition',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, MatButtonModule, LogoViewComponent],
  templateUrl: './view-store-requisition.component.html',
  styleUrl: './view-store-requisition.component.css',
  providers:[StoreRequisitionService, DialogUtilService]
})
export class ViewStoreRequisitionComponent {
  storeList:StoreRequisitionDto[]=[];
  viewDto:  StoreRequisitionDto= new StoreRequisitionDto();
  selectedItem: any;
  constructor(
    private router: Router,
    public storeRequisitionServices:StoreRequisitionService,
    private util: UtilService,
    private route:ActivatedRoute,
    private dialogUtilService: DialogUtilService
  ) {}

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    this.fetchAll();
  }
  
  fetchAll() {
    const idParam=this.route.snapshot.paramMap.get('id');
    this.storeRequisitionServices.fetchById(Number(idParam)).subscribe(
      res =>{
        res.items = JSON.parse(res.item);
        this.viewDto=res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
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

  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    return this.progressMap[index].rejected;
  }

  isLoggedInUser(): number {
    return Number(localStorage.getItem("userId"));
  }

  isAssignedUser(storeRequisition: StoreRequisitionDto): boolean {
    return this.isLoggedInUser() !== storeRequisition.submittedById && (localStorage.getItem('department') === 'Operations' || localStorage.getItem('department') === 'Finance') && storeRequisition.status === 'PENDING';
  }

  approveRejectAction(storeRequisition: StoreRequisitionDto) {
    this.dialogUtilService.accept(storeRequisition, 'STORE_REQUISITION').subscribe(
      result => {
        if (result) {
          this.fetchAll();
        }
      }
    );
  }
}
