import { Component, inject, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { UserProfileService } from '../../../service/user-profile.service';
import { UtilService } from '../../../service/util.service';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signature-modal',
  imports: [CommonModule, HttpClientModule, MatButtonModule, MatDialogModule],
  templateUrl: './signature-modal.component.html',
  styleUrl: './signature-modal.component.css',
  providers: [UserProfileService]
})
export class SignatureModalComponent{
  readonly dialogRef = inject(MatDialogRef<SignatureModalComponent>);
  readonly userProfileService = inject(UserProfileService);
  readonly util = inject(UtilService);
  signature: string;
  selectedSignature: string | null = null;

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(){
    this.userProfileService.fetchProfilePage().subscribe(
      (data)=>{
        this.signature = data.base64SignatureImage;
      },
      (err)=>{
        this.util.toastr('Error fetching UserProfile Details', true);
      });
  }
  
  selectSignature(signature: string) {
    this.selectedSignature = signature;
  }

  submit() {
    if (this.selectedSignature) {
      this.dialogRef.close(this.selectedSignature);
    }
  }

  cancel() {
    this.dialogRef.close();
  }
}
