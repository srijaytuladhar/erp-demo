import { Component, OnInit } from '@angular/core';
import {  FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserProfileService } from '../../../service/user-profile.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { userProfileDto } from '../../../model/userProfile-dto';
import { UtilService } from '../../../service/util.service';

@Component({
  selector: 'app-password-reset',
  imports: [ReactiveFormsModule,FormsModule,HttpClientModule,CommonModule],
  templateUrl: './password-reset.component.html',
  styleUrl: './password-reset.component.css',
  providers:[UserProfileService]
})

export class PasswordResetComponent implements OnInit {
  resetForm!:FormGroup;
  Id!:number;
 


  constructor(
    private fb:FormBuilder,
    private usersService:UserProfileService,
    private router:Router,
    private route:ActivatedRoute,
    private util:UtilService
  ) {}

  ngOnInit(): void {
    this.resetForm=this.fb.group({
      // id:[],
      oldPassword:['', Validators.required],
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
    this.usersService.getUserProfileById(id).subscribe(
      (data)=>{
        this.resetForm.patchValue(data);
      },
      (err)=>{
        this.util.toastr('EError fetching UserProfile Details', true);
      });
  }

  // resetPassword(){
   
  //   if(this.resetForm.invalid){
  //     alert('please fill in all fields');
  //     return;
  //   }
  //   const{ oldPassword,newPassword,confirmPassword }=this.resetForm.value;

  //   if(newPassword !== confirmPassword){
  //     alert('new password and confirm passsword do not match ');
  //     return;
  //   }
    
  //   const payload={
  //     // id:9,
  //     password: oldPassword,
  //     newPassword: newPassword,
  //     confirmPassword: confirmPassword
  //   }
    // const formData = new FormData();
    //   formData.append('oldPassword', oldPassword);
    //   formData.append('newPassword', newPassword);
    //   formData.append('confirmPassword', confirmPassword);

  //   this.usersService.updatePassword(payload).subscribe(
  //     (res) =>{
  //       alert('Password update successfully ')
  //       this.router.navigate(['/home/profile']);
  //     },
  //     (err) =>{
  //       console.error('Error:',err);
  //       alert(err.error?.message || 'Error updating password');
  //     }
  // );
  // }

  goBack() {
    this.router.navigate(['/home/user-profile']);
  }

  resetPassword(){
    if(this.resetForm.valid){
      this.usersService.updatePassword(this.resetForm.value).subscribe({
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

}
