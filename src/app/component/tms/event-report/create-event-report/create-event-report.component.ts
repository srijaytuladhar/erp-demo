import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UtilService } from '../../../../service/util.service';
import { Router } from '@angular/router';
import { EventReportService } from '../../../../service/event-report.service';
import { EventReportDto } from '../../../../model/event-report-dto';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectsComponent } from '../../../common/projects/projects.component';

@Component({
  selector: 'app-create-event-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent],
  templateUrl: './create-event-report.component.html',
  styleUrl: './create-event-report.component.css',
  providers: [provideNativeDateAdapter(), EventReportService, UtilService, DialogUtilService]
})
export class CreateEventReportComponent implements OnInit{
  eventReportForm: FormGroup;
  
  constructor(
    private fb: FormBuilder, 
    private util: UtilService, 
    private router: Router, 
    private dialogUtilService: DialogUtilService,
    private eventReportService: EventReportService
  ) {}

  ngOnInit(): void {
    this.eventReportForm = this.fb.group({
      projectName: ['', Validators.required],
      eventTitle: ['', Validators.required],
      coa: ['', null],
      // dateOfTheEvent: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      location: ['', Validators.required],
      remarks: ['', Validators.required],
      objective: ['', null],
      mainResult: ['', null],
      assignedTeamMember:[null]
    });
  }

  saveEventReport(): void {
    if (this.eventReportForm.valid) {
      this.dialogUtilService.openSignatureDialog( this.eventReportForm,'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const eventReport:EventReportDto = this.eventReportForm.value;
          
          this.eventReportService.createEventReport(eventReport).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.eventReportForm.reset();
              this.goBack();
            }, err=> {
              this.util.toastr(err.error.message, true);
            }
          )
        }
      })
    }
  }

  goBack() {
    this.router.navigate(['/home/event-report']);
  }
}
