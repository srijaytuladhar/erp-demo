import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TravelExpenseDto } from '../../../../model/travel-expense-report-dto';
import { TravelExpenseReportService } from '../../../../service/travel-expense-report.service';
import { Router } from '@angular/router';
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
import { TravelApprovalPlanService } from '../../../../service/travel-approval-plan.service';
import { TravelApprovalPlanDto } from '../../../../model/travel-approval-plan-dto';

@Component({
  selector: 'app-create-travel-expense-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule],
  templateUrl: './create-travel-expense-report.component.html',
  styleUrl: './create-travel-expense-report.component.css',
  providers: [provideNativeDateAdapter(), ProjectService, TravelExpenseReportService, TravelApprovalPlanService, UtilService, DialogUtilService]
})
export class CreateTravelExpenseReportComponent implements OnInit {
  travelExpenseForm: FormGroup;
  teamMembers: any[] = [];
  projectList: ProjectDto[] = [];


  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private travelExpenseReportService: TravelExpenseReportService,
    private projectService: ProjectService,
    private travelApprovalPlanService: TravelApprovalPlanService
  ) { }

  ngOnInit(): void {
    this.buildForm();
    this.projectService.fetchAllActiveProject().subscribe(
      res => {
        this.projectList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );

    this.travelApprovalPlanService.fetchMyApprovedPlans().subscribe(
      res => {
        if (res && res.length > 0) {
          this.onPlanSelected(res[0]);
        }
      }, err => {
        console.error('Error fetching approved plans:', err);
      }
    );
  }

  private buildForm(): void {
    this.travelExpenseForm = this.fb.group({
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

  onFileSelected(event: any, documentType: string): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFiles[documentType] = file;
    }
  }

  removeFile(documentType: string): void {
    delete this.selectedFiles[documentType];
  }

  onPlanSelected(plan: TravelApprovalPlanDto): void {
    if (!plan) return;

    // Clear existing form arrays
    this.accommodations.clear();
    this.transportations.clear();

    // Map travel date range: use earliest start and latest end across all travel entries
    if (plan.travel && plan.travel.length > 0) {
      const startDates = plan.travel.map(t => new Date(t.travelStartDate)).sort((a, b) => a.getTime() - b.getTime());
      const endDates = plan.travel.map(t => new Date(t.travelEndDate)).sort((a, b) => b.getTime() - a.getTime());
      this.travelExpenseForm.patchValue({
        travelStartDate: startDates[0],
        travelEndDate: endDates[0]
      });
    }

    // Map purpose (combine purpose + workPlan)
    let purpose = plan.purpose || '';
    if (plan.workPlan) {
      purpose = purpose ? purpose + ' - ' + plan.workPlan : plan.workPlan;
    }
    this.travelExpenseForm.patchValue({ purpose });

    // Map remarks
    if (plan.remarks) {
      this.travelExpenseForm.patchValue({ remarks: plan.remarks });
    }

    // Map lodgin → accommodations
    if (plan.lodgin && plan.lodgin.length > 0) {
      plan.lodgin.forEach(lodgin => {
        this.accommodations.push(this.fb.group({
          projectName: [lodgin.projectName || '', Validators.required],
          budgetLine: [lodgin.budget || '', null],
          accomodationStartDate: [lodgin.checkInDate ? new Date(lodgin.checkInDate) : null, Validators.required],
          accomodationEndDate: [lodgin.checkOutDate ? new Date(lodgin.checkOutDate) : null, Validators.required],
          ratePerNight: [0, Validators.required],
          vatApplicable: [false],
          remarks: [lodgin.details || '', null]
        }));
      });
    }



    // Map vehicleSection → transportations
    if (plan.vehicleSection && plan.vehicleSection.length > 0) {
      plan.vehicleSection.forEach(vehicle => {
        this.transportations.push(this.fb.group({
          projectName: [vehicle.projectName || '', Validators.required],
          budgetLine: [vehicle.budget || '', null],
          date: [vehicle.vehicleStartDate ? new Date(vehicle.vehicleStartDate) : null, Validators.required],
          fromLocation: [vehicle.fromLocation || '', Validators.required],
          toLocation: [vehicle.toLocation || '', Validators.required],
          rate: [0, Validators.required],
          total: [0, Validators.required],
          remarks: [vehicle.details || '', null]
        }));
      });
    }

    this.util.toastr('Form auto-filled from Travel Approval Plan', false);
  }

  get accommodations() { return this.travelExpenseForm.get('accommodations') as FormArray; }
  get perDiems() { return this.travelExpenseForm.get('perDiems') as FormArray; }
  get transportations() { return this.travelExpenseForm.get('transportations') as FormArray; }
  get otherExpenses() { return this.travelExpenseForm.get('otherExpenses') as FormArray; }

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

  removeTransportation(index: number): void {
    this.transportations.removeAt(index);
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

  removeOtherExpense(index: number): void {
    this.otherExpenses.removeAt(index);
  }

  saveTravelExpense(): void {
    if (this.travelExpenseForm.valid) {
      this.dialogUtilService.openSignatureDialog(this.travelExpenseForm, 'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const localTransportFareClaim: TravelExpenseDto = this.travelExpenseForm.value;

          this.travelExpenseReportService.createTravelExpense(localTransportFareClaim).subscribe(
            res => {
              this.util.toastr(res.message, false);
              const createdId = res.id;

              // Upload any selected files
              const fileKeys = Object.keys(this.selectedFiles);
              if (fileKeys.length > 0 && createdId) {
                let uploaded = 0;
                fileKeys.forEach(docType => {
                  this.travelExpenseReportService.uploadAttachment(createdId, this.selectedFiles[docType], docType).subscribe(
                    () => {
                      uploaded++;
                      if (uploaded === fileKeys.length) {
                        this.travelExpenseForm.reset();
                        this.buildForm();
                        this.selectedFiles = {};
                        this.goBack();
                      }
                    },
                    err => {
                      this.util.toastr('Error uploading attachment: ' + err.error?.message, true);
                      uploaded++;
                      if (uploaded === fileKeys.length) {
                        this.goBack();
                      }
                    }
                  );
                });
              } else {
                this.travelExpenseForm.reset();
                this.buildForm();
                this.goBack();
              }
            }, err => {
              this.util.toastr(err.error.message, true);
            }
          )
        }
      })
    }
  }

  clearZeroOnFocus(controlOrPath: string | any) {
    let control;

    if (typeof controlOrPath === 'string') {
      control = this.travelExpenseForm.get(controlOrPath);
    } else {
      control = controlOrPath;
    }

    if (control?.value === 0) {
      control.setValue(null);
    }
  }


  goBack() {
    this.router.navigate(['/home/travel-expense']);
  }
}
