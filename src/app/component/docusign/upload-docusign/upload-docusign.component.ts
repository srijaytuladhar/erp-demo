import { Component, ElementRef, ViewChild, NgZone } from '@angular/core';
import { PDFDocument, StandardFonts } from 'pdf-lib';
import { saveAs } from 'file-saver';
import { BrowserModule } from '@angular/platform-browser';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import * as pdfjs from 'pdfjs-dist/legacy/build/pdf';

import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf';

import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import { Router } from '@angular/router';

interface Mark {
  page: number;
  text: string;
  x: number; // PDF units (origin bottom‑left)
  y: number;
}
@Component({
  selector: 'app-upload-docusign',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './upload-docusign.component.html',
  styleUrl: './upload-docusign.component.css',
})
export class UploadDocusignComponent {
  constructor(private router: Router) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.js';
  }

  @ViewChild('canvasContainer', { static: true })
  canvasContainer!: ElementRef<HTMLDivElement>;

  readonly tags = ['[[DATE]]', '[[SIGNATURE]]', '[[NAME]]'];
  selectedTag = this.tags[0];

  private originalPdfBytes: Uint8Array | null = null;
  private pdfDoc!: pdfjsLib.PDFDocumentProxy;
  private scale = 1;
  private marks: { page: number; x: number; y: number; text: string }[] = [];

  async onFileChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    const arrayBuffer = await file.arrayBuffer();
    this.originalPdfBytes = new Uint8Array(arrayBuffer);
    localStorage.setItem(
      'pdf-bytes',
      JSON.stringify(Array.from(this.originalPdfBytes))
    );
    console.log(
      'Original PDF Byte Length (after upload):',
      this.originalPdfBytes.length
    );

    this.pdfDoc = await pdfjsLib.getDocument({ data: this.originalPdfBytes })
      .promise;

    this.canvasContainer.nativeElement.innerHTML = '';
    this.marks = [];

    for (let i = 1; i <= this.pdfDoc.numPages; i++) {
      const page = await this.pdfDoc.getPage(i);
      const viewport = page.getViewport({ scale: 1 });

      this.scale =
        this.canvasContainer.nativeElement.clientWidth / viewport.width;

      const canvas = document.createElement('canvas');
      canvas.width = viewport.width * this.scale;
      canvas.height = viewport.height * this.scale;

      const context = canvas.getContext('2d')!;
      const renderContext = {
        canvasContext: context,
        viewport: page.getViewport({ scale: this.scale }),
      };

      await page.render(renderContext).promise;

      canvas.addEventListener('click', (e) =>
        this.onCanvasClick(e, i - 1, canvas)
      );
      this.canvasContainer.nativeElement.appendChild(canvas);
    }
  }

  private onCanvasClick(
    e: MouseEvent,
    pageIndex: number,
    canvas: HTMLCanvasElement
  ) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const pdfX = x / this.scale;
    const pdfY = (canvas.height - y) / this.scale;

    this.marks.push({
      page: pageIndex,
      x: pdfX,
      y: pdfY,
      text: this.selectedTag,
    });

    const tag = document.createElement('span');
    tag.textContent = this.selectedTag;
    tag.style.position = 'absolute';
    tag.style.left = `${x}px`;
    tag.style.top = `${y}px`;
    tag.style.transform = 'translate(-6px, -6px)';
    tag.style.fontSize = '11px';
    tag.style.background = '#ffffcc';
    tag.style.color = '#333';
    tag.style.padding = '2px 4px';
    tag.style.pointerEvents = 'none';
    tag.style.border = '1px dashed #999';
    canvas.parentElement!.appendChild(tag);
  }

  async downloadTaggedPdf() {
    if (!this.originalPdfBytes || this.originalPdfBytes.length === 0) {
      const storedBytes = localStorage.getItem('pdf-bytes');
      if (storedBytes) {
        this.originalPdfBytes = new Uint8Array(JSON.parse(storedBytes));
      }
    }

    if (!this.originalPdfBytes || this.originalPdfBytes.length === 0) {
      alert('Please upload a PDF first');
      return;
    }
    if (!this.originalPdfBytes || this.originalPdfBytes.length === 0) {
      alert('Please upload a PDF first');
      return;
    }

    console.log('Before download, byte length:', this.originalPdfBytes.length);

    try {
      const pdfDoc = await PDFDocument.load(this.originalPdfBytes);
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      for (const mark of this.marks) {
        const page = pdfDoc.getPage(mark.page);
        page.drawText(mark.text, {
          x: mark.x,
          y: mark.y,
          size: 12,
          font,
        });
      }

      const pdfBytes = await pdfDoc.save();
      saveAs(new Blob([pdfBytes], { type: 'application/pdf' }), 'tagged.pdf');
    } catch (error) {
      console.error('Error while generating tagged PDF:', error);
      alert('Failed to generate tagged PDF. See console for details.');
    }
  }

  goBack(){
    this.router.navigate(['/home/docusign']);
  }
  
}
