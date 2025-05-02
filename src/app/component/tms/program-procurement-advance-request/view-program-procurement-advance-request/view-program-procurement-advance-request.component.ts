import { Component, OnInit } from '@angular/core';
import { ProgramProcurementAdvanceRequestService } from '../../../../service/program-procurement-advance-request.service';
import { ProgramProcurementAdvanceRequestDto } from '../../../../model/program-procurement-advance-request-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { AmountUtilService } from '../../../utils/amount-utils/amount-util.service';
import { LogoComponent } from "../../../common/logo/logo.component";

@Component({
  selector: 'app-view-program-procurement-advance-request',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, LogoComponent],
  templateUrl: './view-program-procurement-advance-request.component.html',
  styleUrl: './view-program-procurement-advance-request.component.css',
  providers:[ProgramProcurementAdvanceRequestService, UtilService]
})
export class ViewProgramProcurementAdvanceRequestComponent implements OnInit{
  grandTotal: number = 0;
  programProcurementAdvanceRequest:  ProgramProcurementAdvanceRequestDto;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService, 
    private router: Router,
    private programProcurementAdvanceRequestService: ProgramProcurementAdvanceRequestService,
    private amountUtil: AmountUtilService
  ){

  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.programProcurementAdvanceRequestService.fetchById(Number(idParam)).subscribe(
      res =>{ 
        this.grandTotal = res.expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
        this.programProcurementAdvanceRequest=res;
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/program-procurement-advance-request']);
  }

  returnAmountInWords(): string {
    return this.amountUtil.amountInWords(this.grandTotal, false);
  }

}
