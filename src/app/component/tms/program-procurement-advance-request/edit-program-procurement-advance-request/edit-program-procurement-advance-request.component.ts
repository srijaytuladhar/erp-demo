import {Component, OnInit} from '@angular/core';
import {FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {UtilService} from '../../../../service/util.service';
import {ProgramProcurementAdvanceRequestService} from '../../../../service/program-procurement-advance-request.service';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {MatButtonModule} from '@angular/material/button';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatRadioModule} from '@angular/material/radio';
import {MatSelectModule} from '@angular/material/select';
import {MatIconModule} from '@angular/material/icon';
import {DialogUtilService} from '../../../utils/dialog-util.service';
import {ProjectsComponent} from "../../../common/projects/projects.component";

@Component({
  selector: 'app-edit-program-procurement-advance-request',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent],
  templateUrl: './edit-program-procurement-advance-request.component.html',
  styleUrl: './edit-program-procurement-advance-request.component.css',
  providers: [ProgramProcurementAdvanceRequestService, UtilService, DialogUtilService]
})
export class EditProgramProcurementAdvanceRequestComponent implements OnInit {
  programProcurementAdvanceRequestForm!: FormGroup;
  id!: number;
  resendMode = false;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private dialogUtilService: DialogUtilService,
    private programProcurementAdvanceRequestService: ProgramProcurementAdvanceRequestService
  ) {
  }

  ngOnInit(): void {
    this.resendMode = history.state.resendMode ?? false;

    this.programProcurementAdvanceRequestForm = this.fb.group({
      id: [null],
      name: ['', Validators.required],
      projectName: ['', Validators.required],
      purpose: ['', Validators.required],
      bankName: [''],
      bankBranch: [''],
      accountNumber: [''],
      accountName: [''],
      remarks: [''],
      assignedTeamMember: [null],
      expenses: this.fb.array([this.createExpenseGroup()])
    });

    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.id = +id;
        this.loadData(this.id);
      }
    });
  }

  createExpenseGroup(exp?: any): FormGroup {
    return this.fb.group({
      nature: [exp?.nature || '', Validators.required],
      amount: [exp?.amount != null ? Number(exp.amount) : 0, [Validators.required, Validators.min(0)]]
    });
  }

  get expenses(): FormArray {
    return this.programProcurementAdvanceRequestForm.get('expenses') as FormArray;
  }

  addExpense(): void {
    this.expenses.push(this.createExpenseGroup());
  }

  removeExpense(i: number): void {
    if (this.expenses.length > 1) {
      this.expenses.removeAt(i);
    }
  }

  loadData(id: number): void {
    this.programProcurementAdvanceRequestService.fetchById(id).subscribe(
      (data) => {
        this.expenses.clear();

        if (data.expenses && Array.isArray(data.expenses) && data.expenses.length > 0) {
          data.expenses.forEach((ex: any) => {
            this.expenses.push(this.createExpenseGroup(ex));
          });
        } else {
          this.expenses.push(this.createExpenseGroup());
        }

        this.programProcurementAdvanceRequestForm.patchValue({
          id: data.id,
          name: data.name,
          projectName: data.projectName,
          purpose: data.purpose,
          bankName: data.bankName,
          bankBranch: data.bankBranch,
          accountNumber: data.accountNumber,
          accountName: data.accountName,
          remarks: data.remarks,
          assignedTeamMember: data.assignedTeamMember || null
        });
      },
      () => {
        this.util.toastr("Error loading request details", true);
      }
    );
  }

  submit(): void {
    if (!this.programProcurementAdvanceRequestForm.valid) {
      this.util.toastr("Please fill all required fields", true);
      return;
    }

    const payload = this.programProcurementAdvanceRequestForm.value;
    payload.expenses = payload.expenses.map((e: any) => ({
      ...e,
      amount: Number(e.amount)
    }));

    if (this.resendMode) {
      this.dialogUtilService
        .openSignatureDialog(this.programProcurementAdvanceRequestForm, 'assignedTeamMember', false, null, false)
        .subscribe(selectedSignature => {
          if (!selectedSignature) return;

          payload.resendMode = true;

          this.programProcurementAdvanceRequestService.updateProgramProcurementAdvanceRequest(payload).subscribe(
            () => {
              this.util.toastr("Request resent successfully", false);
              this.router.navigate(['/home/program-procurement-advance-request']);
            },
            () => this.util.toastr("Error while resending", true)
          );
        });
      return;
    }

    payload.resendMode = false;

    this.programProcurementAdvanceRequestService.updateProgramProcurementAdvanceRequest(payload).subscribe(
      () => {
        this.util.toastr("Request updated successfully", false);
        this.router.navigate(['/home/program-procurement-advance-request']);
      },
      () => {
        this.util.toastr("Error updating request", true);
      }
    );
  }

  goBack(): void {
    this.router.navigate(['/home/program-procurement-advance-request']);
  }
}

