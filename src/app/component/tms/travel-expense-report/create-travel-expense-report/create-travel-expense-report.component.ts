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
import {ProjectService} from '../../../../service/project.service';
import {ProjectDto} from '../../../../model/project-dto';

@Component({
  selector: 'app-create-travel-expense-report',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule],
  templateUrl: './create-travel-expense-report.component.html',
  styleUrl: './create-travel-expense-report.component.css',
  providers: [provideNativeDateAdapter(),ProjectService, TravelExpenseReportService, UtilService, DialogUtilService]
})
export class CreateTravelExpenseReportComponent implements OnInit{
  travelExpenseForm: FormGroup;
  teamMembers: any[] = [];
  projectList: ProjectDto[] = [];

  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private travelExpenseReportService: TravelExpenseReportService,
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.projectService.fetchAllActiveProject().subscribe(
      res => {
        this.projectList = res;
      }, err => {
        this.util.toastr(err.error.message, true);
      }
    );
  }

  private buildForm(): void {
    this.travelExpenseForm = this.fb.group({
      name: ['', Validators.required],
      remarks: ['', Validators.required],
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
      assignedTeamMember:[null]
    });
  }

  get accommodations() { return this.travelExpenseForm.get('accommodations') as FormArray; }
  get perDiems() { return this.travelExpenseForm.get('perDiems') as FormArray; }
  get transportations() { return this.travelExpenseForm.get('transportations') as FormArray; }
  get otherExpenses() { return this.travelExpenseForm.get('otherExpenses') as FormArray; }

  addAccommodation() {
    this.accommodations.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', Validators.required],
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
      budgetLine: ['', Validators.required],
      perDiemStartDate: [null, Validators.required],
      perDiemEndDate: [null, Validators.required],
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      perDiemRate: [0, Validators.required],
      halfDay:[false],
      remarks: ['', null]
    }));
  }

  removePerDiem(index: number): void {
    this.perDiems.removeAt(index);
  }

  addTransportation() {
    this.transportations.push(this.fb.group({
      projectName: ['', Validators.required],
      budgetLine: ['', Validators.required],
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
      budgetLine: ['', Validators.required],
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
      this.dialogUtilService.openSignatureDialog( this.travelExpenseForm,'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const localTransportFareClaim:TravelExpenseDto = this.travelExpenseForm.value;

          this.travelExpenseReportService.createTravelExpense(localTransportFareClaim).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.travelExpenseForm.reset();
              this.buildForm();
              this.goBack();
            }, err=> {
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
