import { Component } from '@angular/core';
import { TravelExpenseDto } from '../../../../model/travel-expense-report-dto';
import { TravelExpenseReportService } from '../../../../service/travel-expense-report.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from "../../../utils/pdf-utils/pdf-download/pdf-download.component";
import { LogoComponent } from "../../../common/logo/logo.component";

@Component({
  selector: 'app-view-travel-expense-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, LogoComponent],
  templateUrl: './view-travel-expense-report.component.html',
  styleUrl: './view-travel-expense-report.component.css',
   providers:[TravelExpenseReportService, UtilService]
})
export class ViewTravelExpenseReportComponent {
  travelExpense: TravelExpenseDto;
  
    constructor(
      private route: ActivatedRoute,
      private util:UtilService, 
      private router:Router,
      private travelExpenseReportService:TravelExpenseReportService
    ){
  
    }
  
    ngOnInit(): void {
      const idParam = this.route.snapshot.paramMap.get('id');
      this.travelExpenseReportService.fetchById(Number(idParam)).subscribe(
        res =>{
          this.travelExpense=res;
        },err =>{
            this.util.toastr(err.error.message, true);
        }
      );
    }
  
    goBack() {
      this.router.navigate(['/home/travel-expense']);
    }
}
