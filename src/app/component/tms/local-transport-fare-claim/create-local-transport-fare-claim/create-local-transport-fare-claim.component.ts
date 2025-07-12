import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { LocalTransportFareClaimService } from '../../../../service/local-transport-fare-claim.service';
import { LocalTransportFareClaimDto } from '../../../../model/local-transport-fare-claim-dto';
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
import { provideNativeDateAdapter } from '@angular/material/core';
import { UsersService } from '../../../../service/users.service';
import { AssignMemberComponent } from '../../../common/assign-member/assign-member.component';
import { DialogUtilService } from '../../../utils/dialog-util.service';
import { ProjectsComponent } from '../../../common/projects/projects.component';
import {MatCheckbox} from '@angular/material/checkbox';

@Component({
  selector: 'app-create-local-transport-fare-claim',
  imports: [AssignMemberComponent, ProjectsComponent, CommonModule, FormsModule, HttpClientModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatSelectModule, MatButtonModule, MatDatepickerModule, MatIconModule],
  templateUrl: './create-local-transport-fare-claim.component.html',
  styleUrl: './create-local-transport-fare-claim.component.css',
  providers: [provideNativeDateAdapter(), LocalTransportFareClaimService, UtilService, UsersService, DialogUtilService]
})
export class CreateLocalTransportFareClaimComponent implements OnInit{
  localTransportFareClaimForm: FormGroup;
  teamMembers: any[] = [];

  constructor(
    private fb: FormBuilder,
    private util: UtilService,
    private router: Router,
    private userService: UsersService,
    private dialogUtilService: DialogUtilService,
    private localTransportFareClaimServicecal: LocalTransportFareClaimService
  ) {}

  ngOnInit(): void {
    this.localTransportFareClaimForm = this.fb.group({
      name: ['', Validators.required],
      vehicleNo: ['', Validators.required],
      purposeOfVisit: ['', Validators.required],
      projectName: ['', Validators.required],
      selectedMember: [null],
      // fromLocation: ['', Validators.required],
      // toLocation: ['', Validators.required],
      // totalAmount: ['', Validators.required],
      date: ['', Validators.required],
      perTransfers: this.fb.array([]),
      totalAmountInWords: ['', null],
      remarks: ['', null],
      assignedTeamMember:[null]
    });

    this.userService.fetchAllUsers().subscribe(
      res => {
          this.teamMembers = res;
      }, err => {

      }
    );
  }

  get perTransfers(){return this.localTransportFareClaimForm.get('perTransfers') as FormArray;}

  addperTransfers(): void {
    this.perTransfers.push(this.fb.group({
      fromLocation: ['', Validators.required],
      toLocation: ['', Validators.required],
      amount: [0, Validators.required]
    }));
  }

  removeperTransfers(index: number): void {
    this.perTransfers.removeAt(index);
  }



  saveLocalTransportFareClaim(): void {
    if (this.localTransportFareClaimForm.valid) {
      this.dialogUtilService.openSignatureDialog( this.localTransportFareClaimForm,'assignedTeamMember', false, null, false).subscribe(selectedSignature => {
        if (selectedSignature) {
          const localTransportFareClaim:LocalTransportFareClaimDto = this.localTransportFareClaimForm.value;

          this.localTransportFareClaimServicecal.createLocalTransportFareClaim(localTransportFareClaim).subscribe(
            res=> {
              this.util.toastr(res.message, false);
              this.localTransportFareClaimForm.reset();
              this.goBack();
            }, err=> {
              this.util.toastr(err.error.message, true);
            }
          )
        }
      })
    }
  }

  clearZeroOnFocus(control: AbstractControl | null) {
    if (control?.value === 0) {
      control.setValue(null);
    }
  }
  goBack() {
    this.router.navigate(['/home/local-transport-fare-claim']);
  }
}
