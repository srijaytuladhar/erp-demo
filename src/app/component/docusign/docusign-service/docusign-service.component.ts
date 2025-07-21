import { Component, ElementRef, ViewChild } from '@angular/core';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { saveAs } from 'file-saver';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { DocusignService } from '../../../service/docusign.service';
import { UtilService } from '../../../service/util.service';
import { HttpClientModule } from '@angular/common/http';
import { LoadingPageComponent } from '../../common/loading-page/loading-page.component';
@Component({
  selector: 'app-docusign-service',
  imports: [HttpClientModule,CommonModule, FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, LoadingPageComponent],
  templateUrl: './docusign-service.component.html',
  styleUrl: './docusign-service.component.css',
  providers:[ DocusignService]
})
export class DocusignServiceComponent {
 @ViewChild('canvasContainer', { static: true }) canvasContainer!: ElementRef<HTMLDivElement>;
  userEmail;
  tags = ['[[DATE1]]', '[[SIGNATURE1]]', '[[NAME1]]',
    '[[DATE2]]', '[[SIGNATURE2]]', '[[NAME2]]',
    '[[DATE3]]', '[[SIGNATURE3]]', '[[NAME3]]',
    '[[DATE4]]', '[[SIGNATURE4]]', '[[NAME4]]'];
  selectedTag = this.tags[0];

  pdfDoc!: pdfjsLib.PDFDocumentProxy;
  scale = 1;
  invisibleTags: { page: number; x: number; y: number; tag: string }[] = [];
  isLoading: boolean = false;

  constructor(private router: Router, private docusignService: DocusignService, private util: UtilService) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';
  }

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    const buffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    sessionStorage.setItem('pdf-bytes', JSON.stringify(Array.from(uint8Array)));

    console.log('✅ File uploaded, length:', uint8Array.length);

    this.pdfDoc = await pdfjsLib.getDocument({ data: uint8Array }).promise;
    this.invisibleTags = [];
    this.canvasContainer.nativeElement.innerHTML = '';

    for (let i = 1; i <= this.pdfDoc.numPages; i++) {
      const page = await this.pdfDoc.getPage(i);
      const viewport = page.getViewport({ scale: 1 });
      this.scale = this.canvasContainer.nativeElement.clientWidth / viewport.width;
      const scaledViewport = page.getViewport({ scale: this.scale });

      const canvas = document.createElement('canvas');
      canvas.width = scaledViewport.width;
      canvas.height = scaledViewport.height;
      canvas.style.border = '1px solid #999';
      canvas.style.marginBottom = '10px';
      canvas.style.position = 'relative';

      const ctx = canvas.getContext('2d')!;
      await page.render({ canvasContext: ctx, viewport: scaledViewport }).promise;

      canvas.addEventListener('click', (e) => this.onCanvasClick(e, i - 1, canvas));

      this.canvasContainer.nativeElement.appendChild(canvas);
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
  }

  bytesStr;
  async downloadPdf() {
    this.bytesStr = sessionStorage.getItem('pdf-bytes');
    if (!this.bytesStr) {
      alert('Please upload a PDF first');
      return;
    }

    const byteArray = new Uint8Array(JSON.parse(this.bytesStr));
    console.log('📥 Downloading. Loaded bytes:', byteArray.length);

    try {
      const pdfDoc = await PDFDocument.load(byteArray);
      const metadata = JSON.stringify(this.invisibleTags);
      pdfDoc.setTitle(metadata);

      const finalPdfBytes = await pdfDoc.save();
      const blob = new Blob([finalPdfBytes], { type: 'application/pdf' });

      const formData = new FormData();
      formData.append('file', blob, 'DigitalSignatureDocument.pdf');
      formData.append('email', this.userEmail);

      this.isLoading = true;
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
      this.isLoading = false;
    } catch (error) {
      console.error('Error saving PDF:', error);
      alert('Failed to save PDF.');
    }
  }

  goBack(){
    this.router.navigate(['/home/docusign']);
  }
  
}
