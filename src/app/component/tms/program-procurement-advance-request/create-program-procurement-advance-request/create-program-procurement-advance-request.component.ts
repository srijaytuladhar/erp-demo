import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TravelApprovalPlanDto } from '../../../../model/travel-approval-plan-dto';
import { UsersService } from '../../../../service/users.service';
import { UtilService } from '../../../../service/util.service';
import { ProgramProcurementAdvanceRequestService } from '../../../../service/program-procurement-advance-request.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { ProgramProcurementAdvanceRequestDto } from '../../../../model/program-procurement-advance-request-dto';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectsComponent } from "../../../common/projects/projects.component";

@Component({
  selector: 'app-create-program-procurement-advance-request',
  imports: [CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule, ProjectsComponent],
  templateUrl: './create-program-procurement-advance-request.component.html',
  styleUrl: './create-program-procurement-advance-request.component.css',
  providers: [ProgramProcurementAdvanceRequestService, UtilService, DialogUtilService]
})
export class CreateProgramProcurementAdvanceRequestComponent implements OnInit {
  programProcurementAdvanceRequestForm: FormGroup;
  teamMembers: any[] = [];
  
  constructor(
    private fb: FormBuilder, 
    private util: UtilService, 
    private router:Router, 
    private dialogUtilService: DialogUtilService,
    private programProcurementAdvanceRequestService:ProgramProcurementAdvanceRequestService
  ) {}

  ngOnInit(): void {
    this.programProcurementAdvanceRequestForm = this.fb.group({
      name: ['', Validators.required],
      projectName: ['', Validators.required],
      // requiredAmountInWords: ['', Validators.required],
      purpose: ['', Validators.required],
      bankName: ['', null],
      bankBranch: ['', null],
      accountName: ['', null],
      accountNumber: ['', null],
      expenses: this.fb.array([]),
      assignedTeamMember:[null],
      remarks: ['', null],
    });
    this.addExpense();
  }

  saveProgramProcurementAdvanceRequest(): void {
    if (this.programProcurementAdvanceRequestForm.valid) {
      this.dialogUtilService.openSignatureDialog( this.programProcurementAdvanceRequestForm,'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const programProcurementAdvanceRequest:ProgramProcurementAdvanceRequestDto=this.programProcurementAdvanceRequestForm.value;
          
          this.programProcurementAdvanceRequestService.createProgramProcurementAdvanceRequest(programProcurementAdvanceRequest).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.programProcurementAdvanceRequestForm.reset();
              this.goBack();
            }, err=> {
              this.util.toastr(err.error.message, true);
            }
          )
        }
      })
    }
  }

  get expenses(): FormArray {
    return this.programProcurementAdvanceRequestForm.get('expenses') as FormArray;
  }

  addExpense(): void {
    const expenseGroup = this.fb.group({
      nature: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]]
    });

    this.expenses.push(expenseGroup);
  }

  goBack() {
    this.router.navigate(['/home/program-procurement-advance-request']);
  }

  removeExpense(index: number): void {
    this.expenses.removeAt(index);
  }

}
