import { Component, Inject, inject, Input, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { UserProfileService } from '../../../service/user-profile.service';
import { UtilService } from '../../../service/util.service';
import { HttpClientModule } from '@angular/common/http';
import { UsersService } from '../../../service/users.service';
import { DummyData } from '../../../config/dummy-data';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatStepperModule} from '@angular/material/stepper';
import {FormControl, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime } from 'rxjs';
import {MatCheckbox} from '@angular/material/checkbox';

@Component({
  selector: 'app-signature-modal',
  imports: [CommonModule, HttpClientModule, FormsModule, MatButtonModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule, MatStepperModule, MatCheckbox],
  templateUrl: './signature-modal.component.html',
  styleUrl: './signature-modal.component.css',
  providers: [UserProfileService, UsersService, UtilService],
  // viewProviders: [{ provide: ControlContainer, useExisting: FormGroupDirective }]
})
export class SignatureModalComponent{
  constructor(
    public dialogRef: MatDialogRef<SignatureModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userProfileService: UserProfileService,
    private userService: UsersService,
    private util: UtilService
  ) {}
  acknowledgeControl: FormControl = new FormControl(false);
  signature: string;
  selectedSignature: string | null = null;
  remarksControl = new FormControl('', [Validators.required]);

  teamMembers: any[] = [];

  selectedMember: any = null;

  isApprove: boolean = null;
  isBtnClicked: boolean = false;
  isProfileValid: boolean = false;

  searchControl = new FormControl('');
  searchText = '';

  ngOnInit(): void {
    console.log(this.data)
    this.loadUserProfile();
    this.userService.fetchAllUsers('ACTIVE').subscribe(
      res => {
          this.teamMembers = res;
          console.log(this.teamMembers)
          if (this.data.department) {
            this.teamMembers = res.filter(member => (member.department === this.data.department[0] || member.department === this.data.department[1]));
          }

          // Auto-select the Line Manager as the default assignee
          if (!this.data.hideAssignStep && this.data.stage !== 'APPROVE') {
            const lineManager = this.teamMembers.find(
              member => member.department === 'Line Manager'
            );
            if (lineManager && this.data.controlName) {
              this.selectedMember = lineManager;
              this.data.formGroup.controls[this.data.controlName].setValue(lineManager.userid);
            }
          }
      }, err => {

      }
    );

    this.searchControl.valueChanges
    .pipe(debounceTime(200))
    .subscribe((text: string) => {
      this.searchText = (text || '').toLowerCase();
    });
  }

  returnStatus(status: string): string {
    if (status === 'danger') {
      return 'Travel';
    } else if (status === 'warning') {
      return 'Be right back';
    } else if (status === 'secondary') {
      return 'Away';
    }
    return 'Online';
  }

  loadUserProfile(){
    this.userProfileService.fetchProfilePage().subscribe(
      (data)=>{
        this.signature = data.base64SignatureImage;
        if (this.signature !== null) {
          this.isProfileValid = true;
        }
      },
      (err)=>{
        this.isProfileValid = false;

        // this.util.toastr('Error fetching UserProfile Details', true);
      });
  }

  selectSignature(signature: string) {
    this.selectedSignature = signature;
  }

  onMemberSelected(event: any): void {
    this.selectedMember = this.teamMembers.find(member => member.userid === event.value);

    if (this.data.controlName) {
      this.data.formGroup.controls[this.data.controlName].setValue(this.selectedMember.userid);
    }
  }

  closeDialog() {
    this.dialogRef.close();
  }

  submit() {
    if (this.data.isApproveReject && !this.isApprove && this.remarksControl.invalid) {
      this.remarksControl.markAsTouched();
      return;
    }

    this.dialogRef.close({
      isApprove: this.isApprove,
      selectedSignature: this.selectedSignature,
      remarks: !this.isApprove && this.data.isApproveReject ? this.remarksControl.value : null,
      acknowledge: this.acknowledgeControl.value
    });
  }

  getProfileImage(base64: string): string {
      let image = '';
      if (base64 !== null && base64 !== undefined && base64 !== '') {
        image = base64;
      } else {
        image = DummyData.USER;
      }
      return image;
  }

  toggleApprove(isApprove: boolean)  {
    this.isApprove = isApprove;
    this.isBtnClicked = true;
    // if (this.isApprove === null) {
    //   this.isApprove = true;
    // } else {
    //   this.isApprove = !this.isApprove
    // }
  }


isVisible(member: any): boolean {
  return member.fullName.toLowerCase().includes(this.searchText);
}

stopKeyEvents(event: KeyboardEvent) {
  const key = event.key.toLowerCase();
  if (key === ' ' || (event.ctrlKey && key === 'a')) {
    event.stopPropagation();
  }
}
}
