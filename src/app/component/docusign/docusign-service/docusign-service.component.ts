import { Component, ElementRef, ViewChild } from '@angular/core';
import { PDFDocument } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DocusignService } from '../../../service/docusign.service';
import { UtilService } from '../../../service/util.service';
import { HttpClientModule } from '@angular/common/http';
import { LoadingPageComponent } from '../../common/loading-page/loading-page.component';
import { MatIconModule } from '@angular/material/icon';
import { IndexedDbService } from '../../common/indexed-db/indexeddb.service';
@Component({
  selector: 'app-docusign-service',
  imports: [HttpClientModule,CommonModule, FormsModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, LoadingPageComponent, MatIconModule],
  templateUrl: './docusign-service.component.html',
  styleUrl: './docusign-service.component.css',
  providers:[ DocusignService, IndexedDbService]
})
export class DocusignServiceComponent {
 @ViewChild('canvasContainer', { static: true }) canvasContainer!: ElementRef<HTMLDivElement>;
 docusignForm: FormGroup;
  tags = ['[[DATE1]]', '[[SIGNATURE1]]', '[[NAME1]]',
    '[[DATE2]]', '[[SIGNATURE2]]', '[[NAME2]]',
    '[[DATE3]]', '[[SIGNATURE3]]', '[[NAME3]]',
    '[[DATE4]]', '[[SIGNATURE4]]', '[[NAME4]]'];
  selectedTag = this.tags[0];

  pdfDoc!: pdfjsLib.PDFDocumentProxy;
  scale = 1;
  invisibleTags: { page: number; x: number; y: number; tag: string }[] = [];
  isLoading: boolean = false;

  constructor(private router: Router, private docusignService: DocusignService, private util: UtilService, private fb:FormBuilder,
      private indexedDb: IndexedDbService

  ) {
    this.filePresent = false;
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';
    this.docusignForm = this.fb.group({
      emails: this.fb.array([this.createEmailForm()]),
      ccEmails: this.fb.array([this.createCCEmailForm()])
    });
  }

  get emails(): FormArray {
    return this.docusignForm.get('emails') as FormArray;
  }

  createEmailForm(): FormGroup {
    return this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  addEmail(): void {
    this.emails.push(this.createEmailForm());
  }

  removeEmail(index: number): void {
    if (this.emails.length > 1) {
      this.emails.removeAt(index);
    }
  }

  get ccEmails(): FormArray {
    return this.docusignForm.get('ccEmails') as FormArray;
  }

  createCCEmailForm(): FormGroup {
    return this.fb.group({
      // ccEmail: ['', [Validators.required, Validators.email]]
      ccEmail: ['', null]
    });
  }

  addCCEmail(): void {
    this.ccEmails.push(this.createCCEmailForm());
  }

  removeCCEmail(index: number): void {
    if (this.ccEmails.length > 1) {
      this.ccEmails.removeAt(index);
    }
  }

  filePresent: boolean = false;
  isFileSelected() {
    return this.filePresent;
  }
  async onFileSelected(event: Event) {

    
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

      const filet = input.files?.[0];
    
      if (!filet) return; // Safety check

      const maxSize = 5 * 1024 * 1024; // 5MB

      if (filet.size > maxSize) {
        this.util.toastr('File size exceeded: File size must be below 5MB.', true);
        input.value = ""; // Clear file input
        return;
      }

    const file = input.files[0];
    const buffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    await this.indexedDb.savePdf('uploaded-pdf', uint8Array);

    // sessionStorage.setItem('pdf-bytes', JSON.stringify(Array.from(uint8Array)));

    console.log('✅ File uploaded, length:', uint8Array.length);

    this.pdfDoc = await pdfjsLib.getDocument({ data: uint8Array }).promise;
    this.invisibleTags = [];
    this.canvasContainer.nativeElement.innerHTML = '';

    for (let i = 1; i <= this.pdfDoc.numPages; i++) {
      const page = await this.pdfDoc.getPage(i);
      const viewport = page.getViewport({ scale: 1 });
      this.scale = this.canvasContainer.nativeElement.clientWidth / viewport.width;
      const scaledViewport = page.getViewport({ scale: this.scale });

      // ✅ Create a wrapper div for each page
      const pageWrapper = document.createElement('div');
      pageWrapper.style.position = 'relative';  // important for tag placement
      pageWrapper.style.display = 'inline-block'; 
      pageWrapper.style.marginBottom = '10px';

      const canvas = document.createElement('canvas');
      canvas.width = scaledViewport.width;
      canvas.height = scaledViewport.height;
      canvas.style.border = '1px solid #999';

      const ctx = canvas.getContext('2d')!;
      await page.render({ canvasContext: ctx, viewport: scaledViewport }).promise;

      canvas.addEventListener('click', (e) => this.onCanvasClick(e, i - 1, canvas));

      // append canvas inside wrapper
      pageWrapper.appendChild(canvas);

      // ✅ append wrapper instead of canvas
      this.canvasContainer.nativeElement.appendChild(pageWrapper);
      this.filePresent = true;
    }
  }

  private onCanvasClick(event: MouseEvent, pageIndex: number, canvas: HTMLCanvasElement) {
    const rect = canvas.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickY = event.clientY - rect.top;

    const pdfX = clickX / this.scale;
    const pdfY = (canvas.height - clickY) / this.scale;

    this.invisibleTags.push({ page: pageIndex, x: pdfX, y: pdfY, tag: this.selectedTag });
    console.log(this.invisibleTags)
    const tag = document.createElement('span');
    tag.textContent = this.selectedTag;
    tag.style.position = 'absolute';
    tag.style.left = `${clickX}px`;
    tag.style.top = `${clickY}px`;
    tag.style.transform = 'translate(-6px, -6px)';
    tag.style.fontSize = '11px';
    tag.style.background = '#ffffcc';
    tag.style.color = '#333';
    tag.style.padding = '2px 4px';
    tag.style.pointerEvents = 'none';
    tag.style.border = '1px dashed #999';
    canvas.parentElement!.appendChild(tag);

    this.renderedTags.push(tag);

  }

  bytesStr;
  async downloadPdf() {
  this.isLoading = true;
  const storedPdf = await this.indexedDb.getPdf('uploaded-pdf');

  if (!storedPdf) {
    alert('Please upload a PDF first');
    this.isLoading = false;
    return;
  }

  console.log('📥 Loaded PDF from IndexedDB:', storedPdf.length);

  try {
    const pdfDoc = await PDFDocument.load(storedPdf);
    const metadata = JSON.stringify(this.invisibleTags);
    pdfDoc.setTitle(metadata);

    const finalPdfBytes = await pdfDoc.save();
    const blob = new Blob([finalPdfBytes], { type: 'application/pdf' });

    const validEmails = this.emails.value
      .map((e: any) => e.email?.trim())
      .filter((email: string) => !!email)
      .join(',');

    const validCcEmails = this.ccEmails.value
      .map((e: any) => e.ccEmail?.trim())
      .filter((email: string) => !!email)
      .join(',');

    const formData = new FormData();
    formData.append('file', blob, 'DigitalSignatureDocument.pdf');
    formData.append('emails', validEmails);
    formData.append('ccEmails', validCcEmails);

    this.docusignService.sendDocument(formData).subscribe({
      next: (res) => {
        this.util.toastr('PDF uploaded and email sent successfully!', false);
        this.isLoading = false;
        this.goBack();
      },
      error: (err) => {
        this.util.toastr('Failed to upload PDF to server.', true);
        this.isLoading = false;
      },
    });
  } catch (error) {
    console.error('Error saving PDF:', error);
    alert('Failed to save PDF.');
    this.isLoading = false;
  }
}


  goBack(){
    this.router.navigate(['/home/docusign']);
  }

  renderedTags: HTMLElement[] = [];

  undoLastTag(): void {
  if (!this.invisibleTags.length || !this.renderedTags.length) {
    return;
  }

  // Remove last logical tag
  this.invisibleTags.pop();

  // Remove last rendered tag from DOM
  const lastRenderedTag = this.renderedTags.pop();
  lastRenderedTag?.remove();
}
  
}
