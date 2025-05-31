import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, signal, ViewChildren } from '@angular/core';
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
import { DummyData } from '../../config/dummy-data';
import { UserProfilePageDto } from '../../model/user-profile-page-dto';

@Component({
  selector: 'app-user-profile',
  imports: [HttpClientModule,FormsModule,CommonModule,ReactiveFormsModule, MatDatepickerModule, MatExpansionModule, MatFormFieldModule, MatButtonModule, MatInputModule, MatSelectModule, MatRadioModule],
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css',
  providers:[UserProfileService]
})

export class UserProfileComponent implements OnInit, AfterViewInit {

  userProfile: UserProfilePageDto;
  readonly panelOpenState = signal(false);

  resetPasswordForm: FormGroup;

  userProfileForm:  FormGroup;
  
  selectedImage:File | null=null;
  selectedSignature: File | null=null;
  Id!: number;

  imageBase64: string = DummyData.USER;
  base64SignatureImage:string = DummyData.USER;

  constructor(
    private fb:FormBuilder,
    private router:Router,
    private userProfileServices:UserProfileService,
    private route:ActivatedRoute,
    private util:UtilService,
    private cdr:ChangeDetectorRef
  ){
    this.userProfileForm=this.fb.group({
      file:['',Validators.required],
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
    this.fetchProfile();
  } 

  ngAfterViewInit(): void {}

  loadUserProfile(id: number){
    this.userProfileServices.getUserProfileById(id).subscribe(
      (data)=>{
        this.resetPasswordForm.patchValue(data);
      },
      (err)=>{
        this.util.toastr('EError fetching UserProfile Details', true);
      });
  }
    
  fetchProfile() {
    this.userProfileServices.fetchProfilePage().subscribe(
      res =>{
        this.userProfile = res;
        if (this.userProfile.base64ProfileImage !== null) {
          this.imageBase64 = this.userProfile.base64ProfileImage;
        }
        if (this.userProfile.base64SignatureImage !== null) {
          this.base64SignatureImage = this.userProfile.base64SignatureImage; 
        }
        this.cdr.detectChanges();

      }, err => {
        console.error('Error fetching profile:', err);

      }
    )
  }

  arrayBufferToBase64(buffer: any): string {
    const binary = Array.from(new Uint8Array(buffer)).map(b => String.fromCharCode(b)).join('');
    return window.btoa(binary);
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

  onSignatureSelected(event:any){
    const file= event.target.files?.[0];
    if(file){
      
      this.selectedSignature=file;
    }
  }

  goBack(){
    this.router.navigate(['/home/user-profile']);
  }

  saveUserProfile() {
    if (this.selectedImage) {
      const fileType = this.selectedImage.type;
      const fileSize = this.selectedImage.size;
      const validTypes = ['image/jpeg', 'image/png'];
  
      if (!validTypes.includes(fileType)) {
        this.util.toastr('Only JPEG and PNG files are allowed.', true);
        return;
      }
  
      if (fileSize > 1048576) {
        this.util.toastr('Image must be smaller than 1MB.', true);
        return;
      }
  
      const formData = new FormData();
      formData.append('file', this.selectedImage);
      this.userProfileServices.createUserProfile(formData, 'PROFILE_PICTURE').subscribe({
        next: res => {
          this.util.toastr('Profile picture uploaded successfully', false);
          this.userProfileForm.reset();
          this.selectedImage = null;
          this.fetchProfile();
        },
        error: err => {
          this.util.toastr(err.error?.message || 'An error occurred while saving.', true);
        }
      });
    } else {
      this.util.toastr('Please choose an image before uploading.', true);
    }
  }
  
  saveUserSignature() {
    if (this.selectedSignature) {
      const fileType = this.selectedSignature.type;
      const fileSize = this.selectedSignature.size;
      const validTypes = ['image/jpeg', 'image/png'];
  
      if (!validTypes.includes(fileType)) {
        this.util.toastr('Only JPEG and PNG files are allowed.', true);
        return;
      }
  
      if (fileSize > 1048576) {
        this.util.toastr('Signature must be smaller than 1MB.', true);
        return;
      }
  
      const formData = new FormData();
      formData.append('file', this.selectedSignature);
      this.userProfileServices.createUserProfile(formData, 'SIGNATURE').subscribe({
        next: res => {
          this.util.toastr('Signature uploaded successfully', false);
          this.userProfileForm.reset();
          this.selectedSignature = null;
          this.fetchProfile();
        },
        error: err => {
          this.util.toastr(err.error?.message || 'An error occurred while saving.', true);
        }
      });
    } else {
      this.util.toastr('Please choose a signature before uploading.', true);
    }
  }

  onImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedImage = file;
    }
  }

  
  goToPasswordReset(){
    this.router.navigate(['/home/password-reset']);
  }

}
