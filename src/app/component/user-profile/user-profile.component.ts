import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserProfileService } from '../../service/user-profile.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { UtilService } from '../../service/util.service';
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

  userProfileForm:  FormGroup;
  
  selectedImage:File | null=null;
  selectedSignature: File | null=null;
  Id!: number;

  

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private userProfileServices:UserProfileService,
    private route:ActivatedRoute,
     private util:UtilService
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
      newPassword:['', Validators.required],
      confirmPassword:['', Validators.required]
    });
    this.route.paramMap.subscribe(params=>{
      const id = params.get('id');
      if(id){
        this.Id = +id;
        this.loadUserProfile(this.Id);
      }
    });
  } 
  loadUserProfile(id: number){
    this.userProfileServices.getUserProfileById(id).subscribe(
      (data)=>{
        this.resetPasswordForm.patchValue(data);
      },
      (err)=>{
        this.util.toastr('EError fetching UserProfile Details', true);
      });
  }
    
  resetPassword(){
    if(this.resetPasswordForm.valid){
      this.userProfileServices.updatePassword(this.resetPasswordForm.value).subscribe({
       next: (res: any)=>{
        this.util.toastr('Password reset successfully', false);
        this.router.navigate(['/home/user-profile']);
        },      
      error:(err) =>{
        console.error('update fail:',err);
        this.util.toastr('Unable to update',err);
        alert('update failed: '+err.error.message || 'Something went wrong');
      }
    });
    }
    else{
      this.util.toastr('Please fill in all required fields', true);
    }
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
