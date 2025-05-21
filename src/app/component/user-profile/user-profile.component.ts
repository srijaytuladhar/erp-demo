import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AfterViewInit, ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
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
import * as pdfjsLib from 'pdfjs-dist';
import {  GlobalWorkerOptions } from "pdfjs-dist";
import { PDFDocument } from 'pdf-lib';

GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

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

  pdfPages: number[] = [];
  pdfDoc: any;
  signatureImageUrl: string = '';
  signaturePositions: { [pageIndex: number]: { x: number; y: number } } = {};
  draggingPageIndex: number | null = null;

  originalPdfFile: File | null = null;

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

onImageSelected(event:any){
  const file= event.target.files?.[0];
  if(File){
   
  this.selectedImage=file;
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
    
    

    goToPasswordReset(){
      this.router.navigate(['/home/password-reset']);
    }

  onPdfSelected(event: any): void {
    const file = event.target.files?.[0];
    if (!file) return;

    this.originalPdfFile = file; // Store the PDF file

    const fileReader = new FileReader();
    fileReader.onload = async () => {
      const typedArray = new Uint8Array(fileReader.result as ArrayBuffer);
      const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;
      this.pdfDoc = pdf;
      this.pdfPages = Array.from({ length: pdf.numPages }, (_, i) => i);
      setTimeout(() => this.renderAllPages(), 100);
    };
    fileReader.readAsArrayBuffer(file);
  }

  renderAllPages(): void {
  const fixedWidth = 600; 
  this.pdfPages.forEach(async (pageIndex) => {
    const page = await this.pdfDoc.getPage(pageIndex + 1);
    const canvas: any = document.getElementById(`pdf-canvas-${pageIndex}`);
    const context = canvas.getContext('2d');

    const viewport = page.getViewport({ scale: 1 });
    const scale = fixedWidth / viewport.width;
    const scaledViewport = page.getViewport({ scale });

    canvas.width = scaledViewport.width;
    canvas.height = scaledViewport.height;

    page.render({ canvasContext: context, viewport: scaledViewport });
  });
}

  onDragStart(event: DragEvent, pageIndex: number) {
    this.draggingPageIndex = pageIndex;
  }

  onDragEnd(event: DragEvent, pageIndex: number) {
    const pageElement = (event.target as HTMLElement).closest('.pdf-page') as HTMLElement;
    if (!pageElement) return;

    const pageRect = pageElement.getBoundingClientRect();

    this.signaturePositions[pageIndex] = {
      x: event.clientX - pageRect.left - 50,
      y: event.clientY - pageRect.top - 25
    };

    this.draggingPageIndex = null;
  }

  async submitSignedPdf(): Promise<void> {
  if (!this.originalPdfFile || !this.base64SignatureImage) {
    this.util.toastr('Please upload PDF and signature first.', true);
    return;
  }

  try {
    // Read original PDF file bytes
    const pdfBytes = await this.originalPdfFile.arrayBuffer();

    // Load PDF document with pdf-lib
    const pdfDoc = await PDFDocument.load(pdfBytes);

    // Decode base64 signature PNG
    const signatureImageBytes = Uint8Array.from(atob(this.base64SignatureImage), c => c.charCodeAt(0));
    const signatureImage = await pdfDoc.embedPng(signatureImageBytes);

    // Scale signature image if needed (adjust 0.5 to your desired size)
    const scale = 0.5;
    const signatureDims = signatureImage.scale(scale);

    // Embed signature on each page where a position exists
    for (const [pageIndexStr, pos] of Object.entries(this.signaturePositions)) {
      const pageIndex = Number(pageIndexStr);
      const page = pdfDoc.getPage(pageIndex);

      const { width, height } = page.getSize();

      // pdf-lib uses bottom-left origin; adjust y coordinate accordingly
      const y = height - pos.y - signatureDims.height;

      page.drawImage(signatureImage, {
        x: pos.x,
        y,
        width: signatureDims.width,
        height: signatureDims.height,
      });
    }

    // Save the modified PDF as bytes
    const modifiedPdfBytes = await pdfDoc.save();

    // Create Blob for download and upload
    const signedPdfBlob = new Blob([modifiedPdfBytes], { type: 'application/pdf' });

    // Trigger download
    const url = window.URL.createObjectURL(signedPdfBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'signed_document.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);

    // Prepare FormData for backend upload
    const formData = new FormData();
    formData.append('file', signedPdfBlob, 'signed_document.pdf');

    // Send to backend
    // this.userProfileServices.submitSignedDocument(formData).subscribe({
    //   next: () => this.util.toastr('Signed PDF submitted successfully', false),
    //   error: () => this.util.toastr('Failed to submit PDF', true),
    // });

  } catch (error) {
    console.error('Error signing PDF:', error);
    this.util.toastr('Error processing PDF.', true);
  }
}

}
