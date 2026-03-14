import { Component, ElementRef, ViewChild } from '@angular/core';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';
import { DocusignService } from '../../../service/docusign.service';
import { DocusignDto } from '../../../model/docusign-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { UtilService } from '../../../service/util.service';
import { LoadingPageComponent } from '../../common/loading-page/loading-page.component';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-sign-docusign',
  imports: [HttpClientModule, LoadingPageComponent, CommonModule, FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIcon],
  templateUrl: './sign-docusign.component.html',
  styleUrl: './sign-docusign.component.css',
  providers: [DocusignService],
})
export class SignDocusignComponent {
  @ViewChild('canvasContainer', { static: true })
  canvasContainer!: ElementRef<HTMLDivElement>;

  pdfDocLib!: PDFDocument;

  originalPdfBytes!: Uint8Array;

  isLoading: boolean = false;
  docusignDto: DocusignDto;
  userEmail;
  idParam: string;

  status: string;
  isSigned = false;

  constructor(private docusignService: DocusignService, private route: ActivatedRoute, private util: UtilService, private router: Router) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';
  }

  ngOnInit(): void {
    this.idParam = this.route.snapshot.paramMap.get('id');
    if (!this.idParam) {
      alert('No document ID found');
      return;
    }
    this.loadPdf(Number(this.idParam));
  }

  isTempDocusign(): boolean {
    return localStorage.getItem('tp-docusign') === 'true';
  }

  isSafeToProceed(): boolean {
    if (this.isTempDocusign()) {
      console.log(this.base64Image)
      localStorage.setItem('temp-docusign-email', this.docusignDto.email)
      return this.status !== 'COMPLETED' && this.textValue && (this.base64Image !== null && this.base64Image !== undefined);
    } else {
      return this.status !== 'COMPLETED' && localStorage.getItem('email') === this.docusignDto.email;
    }
  }

  private async loadPdf(id: number) {
    try {
      const dto = await this.docusignService.getDocusignById(id).toPromise();
      this.originalPdfBytes = this.base64ToUint8Array(dto.data as any);
      this.docusignDto = dto;
      this.status = dto.status;

      this.pdfDocLib = await PDFDocument.load(this.originalPdfBytes);
      await this.renderPdfToCanvas(this.originalPdfBytes);
    } catch (err) {
      console.error('Failed to load PDF', err);
      alert('Failed to load PDF');
    }
  }

  async signAndRender() {
    if (!this.pdfDocLib) {
      alert('PDF not loaded yet');
      return;
    }

    const metadata = this.pdfDocLib.getTitle();
    if (!metadata) {
      alert('No tag metadata found in the PDF.');
      return;
    }

    const invisibleTags: { page: number; x: number; y: number; tag: string }[] = JSON.parse(metadata);
    const font = await this.pdfDocLib.embedFont(StandardFonts.Helvetica);

    const signatureTag = `[[SIGNATURE${this.docusignDto.position}]]`;
    const nameTag = `[[NAME${this.docusignDto.position}]]`;
    const dateTag = `[[DATE${this.docusignDto.position}]]`;

    let base64Signature = localStorage.getItem('signatureImage');
    if (this.isTempDocusign()) {
      base64Signature = this.base64Image;
    }
    const name = localStorage.getItem('name') || '';
    const date = new Date().toLocaleDateString();

    const replacementMap: { [tag: string]: string } = {
      [signatureTag]: base64Signature || '',
      [nameTag]: this.isTempDocusign() ? this.textValue : name,
      [dateTag]: date,
    };

    let signatureImage;
    if (base64Signature) {
      try {
        signatureImage = await this.pdfDocLib.embedPng(base64Signature);
      } catch {
        signatureImage = await this.pdfDocLib.embedJpg(base64Signature);
      }
    }

    for (const tag of invisibleTags) {
      if (!tag.tag.includes(this.docusignDto.position.toString())) continue;
      const page = this.pdfDocLib.getPage(tag.page);
      const replacementText = replacementMap[tag.tag] || '';
      if (tag.tag === `[[SIGNATURE${this.docusignDto.position}]]` && signatureImage) {
        const imgWidth = 40;
        const imgHeight = (signatureImage.height / signatureImage.width) * imgWidth;

        page.drawImage(signatureImage, {
          x: tag.x,
          y: tag.y - imgHeight/2,
          width: imgWidth,
          height: imgHeight,
        });
      } else if (replacementText) {
        page.drawText(replacementText, {
          x: tag.x,
          y: tag.y,
          size: 12,
          font,
          color: rgb(0, 0, 0),
        });
      }
    }

    const updatedPdfBytes = await this.pdfDocLib.save();

    await this.renderPdfToCanvas(updatedPdfBytes);
    this.isSigned = true;
  }

  private async renderPdfToCanvas(pdfBytes: Uint8Array) {
    const loadingTask = pdfjsLib.getDocument({ data: pdfBytes });
    const pdf = await loadingTask.promise;

    const container = this.canvasContainer.nativeElement;
    container.innerHTML = ''; // clear previous pages

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);

      const unscaledViewport = page.getViewport({ scale: 1 });

      const containerWidth = container.clientWidth;
      const scale = containerWidth / unscaledViewport.width;

      const viewport = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.border = '1px solid #999';
      canvas.style.marginBottom = '10px';
      canvas.style.position = 'relative';
      canvas.style.width = '100%';
      canvas.style.height = 'auto';

      const context = canvas.getContext('2d')!;
      container.appendChild(canvas);

      await page.render({ canvasContext: context, viewport }).promise;
    }
  }

  private base64ToUint8Array(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  async submitSignedPdf() {
    if (!this.pdfDocLib) {
      alert('');
      this.util.toastr('PDF is not loaded or signed yet', true);
      return;
    }

    try {
      const finalPdfBytes = await this.pdfDocLib.save();
      const blob = new Blob([finalPdfBytes as any], { type: 'application/pdf' });

      const formData = new FormData();
      formData.append('file', blob, 'SignedDocument.pdf');
      formData.append('email', this.isTempDocusign() ? localStorage.getItem('temp-docusign-email') : this.userEmail);
      formData.append('documentId', this.idParam)

      this.isLoading=true;
      this.docusignService.submitDocument(formData).subscribe({
        next: () => {
          this.util.toastr('Signed PDF submitted and emailed successfully!', false);
          this.isLoading =false;
          this.goBack();
        },
        error: (err) => {
          console.error('Failed to submit signed PDF:', err);
          this.util.toastr('Failed to submit signed PDF.', true);
          this.isLoading =false;
        },
      });
    } catch (err) {
      console.error('Error during submission:', err);
      alert('Unexpected error while submitting PDF.');
    }
  }

  goBack(){
    this.router.navigate(['/home/docusign']);
  }

  base64Image: string | null = null;
fileName: string = '';

onImageSelected(event: Event): void {
  const input = event.target as HTMLInputElement;

  if (!input.files || input.files.length === 0) {
    return;
  }

  const file = input.files[0];

  if (!file.type.match('image/png') && !file.type.match('image/jpeg')) {
    console.error('Only PNG or JPG images are allowed');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    this.base64Image = reader.result as string;
    console.log(this.base64Image); // base64 value
  };

  reader.readAsDataURL(file); // converts to base64 automatically
}

textValue: string = '';

onTextChange(event: Event) {
  const input = event.target as HTMLInputElement;
  this.textValue = input.value;
  console.log(this.textValue);
}
}