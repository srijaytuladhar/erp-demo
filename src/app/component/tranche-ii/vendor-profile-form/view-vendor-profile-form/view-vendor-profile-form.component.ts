import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TravelExpenseDto } from '../../../../model/travel-expense-report-dto';
import { TravelExpenseReportService } from '../../../../service/travel-expense-report.service';
import { UtilService } from '../../../../service/util.service';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { UserProfileService } from '../../../../service/user-profile.service';
import { LogoViewComponent } from "../../../common/logo/logo-view.component";
import { PdfDownloadComponent } from "../../../utils/pdf-utils/pdf-download/pdf-download.component";
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-view-vendor-profile-form',
  imports: [LogoViewComponent, PdfDownloadComponent, CommonModule, HttpClientModule],
  providers: [UtilService, UserProfileService],
  templateUrl: './view-vendor-profile-form.component.html',
  styleUrl: './view-vendor-profile-form.component.css'
})
export class ViewVendorProfileFormComponent {
travelExpense: any;
  
  constructor(
    private route: ActivatedRoute,
    private util:UtilService, 
    private router:Router,
    private service:UserProfileService
  ){

  }

  ngOnInit(): void {
    this.fetchAll();
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.service.fetchVendorProfileById(Number(idParam)).subscribe(
      res =>{
        this.travelExpense=res;
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/vendor-profile']);
  }

}
