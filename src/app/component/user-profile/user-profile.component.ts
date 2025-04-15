import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserProfileService } from '../../service/user-profile.service';
import { Router } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
@Component({
  selector: 'app-user-profile',
  imports: [HttpClientModule,FormsModule,CommonModule,ReactiveFormsModule, MatDatepickerModule, MatExpansionModule, MatFormFieldModule, MatButtonModule, MatInputModule, MatSelectModule, MatRadioModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
  providers:[UserProfileService]
})
export class UserProfileComponent implements OnInit {

  readonly panelOpenState = signal(false);

  resetPasswordForm: FormGroup;

  userProfileForm:FormGroup
  selectedImage:File | null=null;
  selectedSignature: File | null=null;

  

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private userProfileServices:UserProfileService
  ){
    this.userProfileForm=this.fb.group({
      userImage:['',Validators.required],
      userSignature:['',Validators.required],
      password:['',Validators.required]
      // filePath:['',Validators.required]


    })
  }
  ngOnInit(): void {
    this.resetPasswordForm = this.fb.group({
      oldPassword: ['', Validators.required],
    });
    }


onImageSelected(event:any){
  const file= event.target.files?.[0];
  if(File){
    this.selectedImage=file;
    // this.userProfileForm.patchValue({ useImage:file });
  }
}

onSignatureSelected(event:any){
  const file= event.target.files?.[0];
  if(file){
    this.selectedSignature=file;
    // this.userProfileForm.patchValue({ userSignature:file });
  }
}

  goBack(){
    this.router.navigate(['/home/user-profile']);
  }
  saveUserProfile(){
      if(this.userProfileForm.valid && this.selectedImage && this.selectedSignature){
        const formData=new FormData();
        formData.append('password', this.userProfileForm.get('password')?.value);
        formData.append('userImage', this.selectedImage);
        formData.append('userSignature',this.selectedSignature);


        // const newProfile:userProfileDto=this.userProfileForm.value;
        this.userProfileServices.createUserProfile(formData).subscribe(
          res=>{
            console.log('Response from API: ',res)
            alert("Successfully saved.....");
            this.userProfileForm.reset();
            this.selectedImage=null;
            this.selectedSignature=null;
          }, err=>{
            console.log('Error Reponse: ',err)
            alert(err.error?.message || "An error occured while saving..");
          }
        )
      }
      else{
        alert("please completely fill all this fields  ");
      }
    }

    goToPasswordReset(){
      this.router.navigate(['/home/password-reset']);
    }

}
