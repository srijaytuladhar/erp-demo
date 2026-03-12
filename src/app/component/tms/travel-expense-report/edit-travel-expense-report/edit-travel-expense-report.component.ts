import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TravelExpenseReportService } from '../../../../service/travel-expense-report.service';
import { AttachmentDto } from '../../../../model/travel-expense-report-dto';
import { Router, ActivatedRoute } from '@angular/router';
import { UtilService } from '../../../../service/util.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { provideNativeDateAdapter } from '@angular/material/core';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectService } from '../../../../service/project.service';
import { ProjectDto } from '../../../../model/project-dto';

@Component({
  selector: 'app-edit-travel-expense-report',
  standalone: true,
  imports: [
    CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule,
    MatCheckboxModule, MatFormFieldModule, MatInputModule, MatRadioModule,
    MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule
  ],
  templateUrl: './edit-travel-expense-report.component.html',
  styleUrls: ['./edit-travel-expense-report.component.css'],
  providers: [provideNativeDateAdapter(), ProjectService, TravelExpenseReportService, UtilService, DialogUtilService]
})
export class EditTravelExpenseReportComponent implements OnInit {
  travelExpenseForm!: FormGroup;
  teamMembers: any[] = [];
  projectList: ProjectDto[] = [];
  Id!: number;
  resendMode = false;
  viewDto: any = null;

  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private route: ActivatedRoute,
    private dialogUtilService: DialogUtilService,
    private travelExpenseReportService: TravelExpenseReportService,
    private projectService: ProjectService
  ) { }

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;
    this.buildForm();

    // Load all projects
    this.projectService.fetchAllActiveProject().subscribe(
      res => this.projectList = res,
      err => this.util.toastr(err.error?.message || 'Error fetching projects', true)
    );

    // Load expense by ID
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.Id = +id;
        this.loadExpense(this.Id);
      }
    });
  }

  private buildForm(): void {
    this.travelExpenseForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      remarks: ['', null],
      designation: ['', Validators.required],
      travelStartDate: [null, Validators.required],
      travelEndDate: [null, Validators.required],
      purpose: ['', null],
      advance: [0, null],
      surplusDeficit: [0, null],
      accommodations: this.fb.array([]),
      perDiems: this.fb.array([]),
      transportations: this.fb.array([]),
      otherExpenses: this.fb.array([]),
      assignedTeamMember: [null],
      docBoardingPass: [false],
      docHotelBill: [false],
      docInvoices: [false],
      docOther: [false]
    });
  }

  selectedFiles: { [key: string]: File } = {};
  existingAttachments: AttachmentDto[] = [];

  onFileSelected(event: any, documentType: string): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFiles[documentType] = file;
    }
  }

  removeFile(documentType: string): void {
    delete this.selectedFiles[documentType];
  }

  downloadAttachment(attachment: AttachmentDto): void {
    this.travelExpenseReportService.downloadAttachment(attachment.id).subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = attachment.fileName;
      a.click();
      window.URL.revokeObjectURL(url);
    });
  }

  deleteExistingAttachment(attachment: AttachmentDto): void {
    this.travelExpenseReportService.deleteAttachment(attachment.id).subscribe(
      () => {
        this.existingAttachments = this.existingAttachments.filter(a => a.id !== attachment.id);
        this.util.toastr('Attachment deleted', false);
      },
      err => this.util.toastr('Error deleting attachment', true)
    );
  }

  getAttachmentsForType(documentType: string): AttachmentDto[] {
    return this.existingAttachments.filter(a => a.documentType === documentType);
  }

  get accommodations() { return this.travelExpenseForm.get('accommodations') as FormArray; }
  get perDiems() { return this.travelExpenseForm.get('perDiems') as FormArray; }
  get transportations() { return this.travelExpenseForm.get('transportations') as FormArray; }
  get otherExpenses() { return this.travelExpenseForm.get('otherExpenses') as FormArray; }

  createAccommodation(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budgetLine: [item?.budgetLine || ''],
      accomodationStartDate: [item?.accomodationStartDate ? new Date(item.accomodationStartDate) : null, Validators.required],
      accomodationEndDate: [item?.accomodationEndDate ? new Date(item.accomodationEndDate) : null, Validators.required],
      ratePerNight: [item?.ratePerNight || 0, Validators.required],
      vatApplicable: [item?.vatApplicable || false],
      remarks: [item?.remarks || '']
    });
  }

  createPerDiem(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budgetLine: [item?.budgetLine || ''],
      perDiemStartDate: [item?.perDiemStartDate ? new Date(item.perDiemStartDate) : null, Validators.required],
      perDiemEndDate: [item?.perDiemEndDate ? new Date(item.perDiemEndDate) : null, Validators.required],
      fromLocation: [item?.fromLocation || '', Validators.required],
      toLocation: [item?.toLocation || '', Validators.required],
      perDiemRate: [item?.perDiemRate || 0, Validators.required],
      halfDay: [item?.halfDay || false],
      remarks: [item?.remarks || '']
    });
  }

  createTransportation(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budgetLine: [item?.budgetLine || ''],
      date: [item?.date ? new Date(item.date) : null, Validators.required],
      fromLocation: [item?.fromLocation || '', Validators.required],
      toLocation: [item?.toLocation || '', Validators.required],
      rate: [item?.rate || 0, Validators.required],
      total: [item?.total || 0, Validators.required],
      remarks: [item?.remarks || '']
    });
  }

  createOtherExpense(item?: any) {
    return this.fb.group({
      projectName: [item?.projectName || '', Validators.required],
      budgetLine: [item?.budgetLine || ''],
      date: [item?.date ? new Date(item.date) : null, Validators.required],
      purpose: [item?.purpose || ''],
      quantity: [item?.quantity || 0, Validators.required],
      rate: [item?.rate || 0, Validators.required],
      remarks: [item?.remarks || '']
    });
  }

  private loadExpense(id: number) {
    this.travelExpenseReportService.fetchById(id).subscribe({
      next: (res) => {
        this.viewDto = res;

        this.accommodations.clear();
        res.accommodations?.forEach((a: any) => this.accommodations.push(this.createAccommodation(a)));

        this.perDiems.clear();
        res.perDiems?.forEach((p: any) => this.perDiems.push(this.createPerDiem(p)));

        this.transportations.clear();
        res.transportations?.forEach((t: any) => this.transportations.push(this.createTransportation(t)));

        this.otherExpenses.clear();
        res.otherExpenses?.forEach((o: any) => this.otherExpenses.push(this.createOtherExpense(o)));

        this.travelExpenseForm.patchValue({
          id: res.id,
          name: res.name,
          remarks: res.remarks,
          designation: res.designation,
          travelStartDate: res.travelStartDate ? new Date(res.travelStartDate) : null,
          travelEndDate: res.travelEndDate ? new Date(res.travelEndDate) : null,
          purpose: res.purpose,
          advance: res.advance,
          surplusDeficit: res.surplusDeficit,
          assignedTeamMember: res.assignedTeamMember,
          docBoardingPass: res.docBoardingPass ?? false,
          docHotelBill: res.docHotelBill ?? false,
          docInvoices: res.docInvoices ?? false,
          docOther: res.docOther ?? false
        });

        this.existingAttachments = res.attachments ?? [];
      },
      error: () => this.util.toastr('Error fetching travel expense', true)
    });
  }

  submit(): void {
    if (!this.travelExpenseForm.valid) {
      this.util.toastr("Please fill all required fields", true);
      return;
    }

    if (this.resendMode) {
      this.dialogUtilService.openSignatureDialog(this.travelExpenseForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {
          if (!selectedSignature) return;

          const payload = this.preparePayload();
          payload.resendMode = true;

          this.travelExpenseReportService.updateTravelExpense(payload).subscribe(
            () => {
              this.util.toastr('Travel expense resent successfully', false);
              this.router.navigate(['/home/travel-expense']);
            },
            () => this.util.toastr('Error resending travel expense', true)
          );
        });
      return;
    }

    const payload = this.preparePayload();
    payload.resendMode = false;

    this.travelExpenseReportService.updateTravelExpense(payload).subscribe(
      () => {
        // Upload any new files
        const fileKeys = Object.keys(this.selectedFiles);
        if (fileKeys.length > 0) {
          let uploaded = 0;
          fileKeys.forEach(docType => {
            this.travelExpenseReportService.uploadAttachment(this.Id, this.selectedFiles[docType], docType).subscribe(
              () => {
                uploaded++;
                if (uploaded === fileKeys.length) {
                  this.util.toastr('Travel expense updated successfully', false);
                  this.router.navigate(['/home/travel-expense']);
                }
              },
              () => {
                uploaded++;
                if (uploaded === fileKeys.length) {
                  this.util.toastr('Travel expense updated, but some attachments failed', true);
                  this.router.navigate(['/home/travel-expense']);
                }
              }
            );
          });
        } else {
          this.util.toastr('Travel expense updated successfully', false);
          this.router.navigate(['/home/travel-expense']);
        }
      },
      () => this.util.toastr('Error updating travel expense', true)
    );
  }

  private preparePayload() {
    const payload = { ...this.travelExpenseForm.value };

    payload.accommodations = payload.accommodations.map((a: any) => ({
      ...a,
      accomodationStartDate: a.accomodationStartDate ? new Date(a.accomodationStartDate) : null,
      accomodationEndDate: a.accomodationEndDate ? new Date(a.accomodationEndDate) : null
    }));

    payload.perDiems = payload.perDiems.map((p: any) => ({
      ...p,
      perDiemStartDate: p.perDiemStartDate ? new Date(p.perDiemStartDate) : null,
      perDiemEndDate: p.perDiemEndDate ? new Date(p.perDiemEndDate) : null
    }));

    payload.transportations = payload.transportations.map((t: any) => ({
      ...t,
      date: t.date ? new Date(t.date) : null
    }));

    payload.otherExpenses = payload.otherExpenses.map((o: any) => ({
      ...o,
      date: o.date ? new Date(o.date) : null
    }));

    return payload;
  }

  clearZeroOnFocus(controlOrPath: string | any) {
    let control;
    if (typeof controlOrPath === 'string') {
      control = this.travelExpenseForm.get(controlOrPath);
    } else {
      control = controlOrPath;
    }
    if (control?.value === 0) control.setValue(null);
  }

  goBack() {
    this.router.navigate(['/home/travel-expense']);
  }

  addAccommodation() {
    this.accommodations.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', null],
      accomodationStartDate: [null, Validators.required],
      accomodationEndDate: [null, Validators.required],
      ratePerNight: [0, Validators.required],
      vatApplicable: [false],
      remarks: ['', null]
    }));
  }

  removeAccommodation(index: number): void {
    this.accommodations.removeAt(index);
  }

  addPerDiem() {
    this.perDiems.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', null],
      perDiemStartDate: [null, Validators.required],
      perDiemEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      perDiemRate: [0, Validators.required],
      halfDay: [false],
      remarks: ['', null]
    }));
  }

  removePerDiem(index: number): void {
    this.perDiems.removeAt(index);
  }

  removeTransportation(index: number): void {
    this.transportations.removeAt(index);
  }

  addTransportation() {
    this.transportations.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', null],
      date: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      rate: [0, Validators.required],
      total: [0, Validators.required],
      remarks: ['', null]
    }));
  }

  removeOtherExpense(i: number) {
    this.otherExpenses.removeAt(i);
  }

  addOtherExpense() {
    this.otherExpenses.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', null],
      date: ['', Validators.required],
      purpose: [''],
      quantity: [0, Validators.required],
      rate: [0, Validators.required],
      remarks: ['', null]
    }));
  }
}
