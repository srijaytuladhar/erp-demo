import { Component, OnInit } from '@angular/core';
import { EventReportDto } from '../../../../model/event-report-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { EventReportService } from '../../../../service/event-report.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { PdfDownloadComponent } from '../../../utils/pdf-utils/pdf-download/pdf-download.component';
import { LogoComponent } from "../../../common/logo/logo.component";
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';

@Component({
  selector: 'app-view-event-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, FontAwesomeModule, PdfDownloadComponent, LogoComponent],
  templateUrl: './view-event-report.component.html',
  styleUrl: './view-event-report.component.css',
  providers: [EventReportService, UtilService]
})
export class ViewEventReportComponent implements OnInit{

  eventReport:  EventReportDto;

  constructor(
    private route: ActivatedRoute,
    private util: UtilService, 
    private router: Router,
    private eventReportService: EventReportService
  ){

  }

  progressMap = StageProgressUtil.progressMap;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.eventReportService.fetchById(Number(idParam)).subscribe(
      res =>{
        this.eventReport=res;   
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  goBack() {
    this.router.navigate(['/home/event-report']);
  }
  
  showStageDiv(index): boolean {
    return StageProgressUtil.showStageDiv(index, this.progressMap);
  }

  isRejected(index):boolean {
    console.log(this.progressMap)
    return this.progressMap[index].rejected;
  }
}
