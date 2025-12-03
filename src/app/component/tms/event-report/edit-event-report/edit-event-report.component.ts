import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import { ActivatedRoute, Router } from '@angular/router';
import { provideNativeDateAdapter } from '@angular/material/core';
import { EventReportService } from '../../../../service/event-report.service';
import { UtilService } from '../../../../service/util.service';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { EventReportDto } from '../../../../model/event-report-dto';
import { StageProgressUtil } from '../../../common/stage-progress/stage-progress-util';

@Component({
  selector: 'app-edit-event-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent],
  templateUrl: './edit-event-report.component.html',
  styleUrl: './edit-event-report.component.css',
  providers: [provideNativeDateAdapter(), EventReportService, UtilService, DialogUtilService]
})
export class EditEventReportComponent implements OnInit{

  eventReport:  EventReportDto;
  progressMap = StageProgressUtil.progressMap;
  eventReportForm: FormGroup;
  reportId: number;
  resendMode = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private eventReportService: EventReportService,
    private dialogUtilService: DialogUtilService,
    private util: UtilService,
  ) {

  }

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;
    this.fetchAll();
    this.reportId = Number(this.route.snapshot.paramMap.get('id'));

    this.eventReportForm = this.fb.group({
      projectName: ['', Validators.required],
      eventTitle: ['', Validators.required],
      coa: ['', null],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      location: ['', Validators.required],
      remarks: ['', null],
      objective: ['', null],
      mainResult: ['', null],
      assignedTeamMember:[null]
    });
  }


   goBack() {
    this.router.navigate(['/home/event-report']);
  }

  fetchAll() {
    const idParam = this.route.snapshot.paramMap.get('id');
    this.eventReportService.fetchById(Number(idParam)).subscribe(
      res =>{
        this.eventReport=res;
        this.progressMap = StageProgressUtil.progessUpdate(res.stage, res.status, this.progressMap);
        // 🔹 Patch values into form
        this.eventReportForm.patchValue({
          projectName: res.projectName,
          eventTitle: res.eventTitle,
          coa: res.coa,
          startDate: res.startDate ? new Date(res.startDate) : '',
          endDate: res.endDate ? new Date(res.endDate) : '',
          location: res.location,
          remarks: res.remarks,
          objective: res.objective,
          mainResult: res.mainResult,
          assignedTeamMember: res.assignedTeamMember
        });
      },err =>{
          this.util.toastr(err.error.message, true);
      }
    );
  }

  onSubmit() {
    if (this.eventReportForm.invalid) return;

    if (this.resendMode) {
      this.dialogUtilService
        .openSignatureDialog(this.eventReportForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {

          if (!selectedSignature) return;

          const payload: EventReportDto = {
            ...this.eventReport,
            ...this.eventReportForm.value,
            id: this.reportId,
            resendMode: true
          };

          console.log("Payload sent to backend (resend):", JSON.stringify(payload, null, 2));

          this.eventReportService.updateEventReport(payload).subscribe(
            () => {
              this.util.toastr("Event report resent successfully", false);
              this.router.navigate(['/home/event-report']);
            },
            err => {
              this.util.toastr(err.error.message, true);
            }
          );
        });

      return;
    }

    const updatedReport: EventReportDto = {
      ...this.eventReport,
      ...this.eventReportForm.value,
      id: this.reportId, // ensure ID is included
      resendMode: false
    };

    this.eventReportService.updateEventReport(updatedReport).subscribe({
      next: () => {
        this.util.toastr('Event report updated successfully', false);
        this.router.navigate(['/home/event-report']);
      },
      error: (err) => {
        this.util.toastr(err.error.message, true);
      }
    });
  }
}
