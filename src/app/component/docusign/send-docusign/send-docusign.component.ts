import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef, Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { PDFDocument } from 'pdf-lib';
import { DocusignService } from '../../../service/docusign.service';
import { UtilService } from '../../../service/util.service';
import * as pdfjsLib from 'pdfjs-dist';
import {  GlobalWorkerOptions } from "pdfjs-dist";
import * as fabric from 'fabric';
import { Router } from '@angular/router';


GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

@Component({
  selector: 'app-send-docusign',
   imports: [HttpClientModule, FormsModule, CommonModule, ReactiveFormsModule, MatFormFieldModule, MatButtonModule, MatInputModule, MatSelectModule],
  templateUrl: './send-docusign.component.html',
  styleUrl: './send-docusign.component.css',
  providers:[ DocusignService]
})
export class SendDocusignComponent {
  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private util: UtilService,
    private docusignService: DocusignService
  ){
  }
  
  userEmail: string = '';

  @ViewChildren('pdfCanvas') pdfCanvasRefs!: QueryList<ElementRef<HTMLCanvasElement>>;
  pdfPages: number[] = [];
  pdfDoc: any;

  originalPdfFile: File | null = null;

  fabricCanvases: fabric.Canvas[] = [];
  annotationMode: 'text' | 'date' | 'image' | null = null;

  showAnnotationMenu = false;
  menuX = 0;
  menuY = 0;
  currentCanvas!: fabric.Canvas;
  currentPointer!: fabric.Point;
  selectedImage: any;

  onPdfSelected(event: any) {
    const file = event.target.files?.[0];
    if (!file) return;

    const maxSizeMB = 5;
    const maxSizeBytes = maxSizeMB * 1024 * 1024;

    if (file.size > maxSizeBytes) {
      this.util.toastr(`File size should not exceed ${maxSizeMB} MB.`, true);
      event.target.value = '';
      return;
    }

    this.originalPdfFile = file;
    const fileReader = new FileReader();
    fileReader.onload = async () => {
      const typedArray = new Uint8Array(fileReader.result as ArrayBuffer);
      try {
        this.pdfDoc = await pdfjsLib.getDocument({ data: typedArray }).promise;
        this.pdfPages = Array.from({ length: this.pdfDoc.numPages }, (_, i) => i);
        this.cdr.detectChanges();

        setTimeout(() => this.renderAllPages(), 0);
      } catch (err) {
        console.error('Error loading PDF:', err);
      }
    };
    fileReader.readAsArrayBuffer(file);
  }

 async renderAllPages() {
  const fixedWidth = 800;

  // Dispose old canvases
  this.fabricCanvases.forEach(c => c.dispose());
  this.fabricCanvases = [];

  // Clear any existing content in the PDF canvases
  this.pdfCanvasRefs.forEach(ref => {
    const canvasEl = ref.nativeElement;
    const context = canvasEl.getContext('2d');
    if (context) {
      context.clearRect(0, 0, canvasEl.width, canvasEl.height);
    }
  });

  for (let i = 0; i < this.pdfDoc.numPages; i++) {
    const page = await this.pdfDoc.getPage(i + 1);
    const pdfCanvasEl = this.pdfCanvasRefs.toArray()[i].nativeElement;
    const pdfContext = pdfCanvasEl.getContext('2d')!;
    const viewport = page.getViewport({ scale: 1 });
    const scale = fixedWidth / viewport.width;
    const scaledViewport = page.getViewport({ scale });

    pdfCanvasEl.width = scaledViewport.width;
    pdfCanvasEl.height = scaledViewport.height;

    // Render the PDF content onto the PDF canvas
    await page.render({ canvasContext: pdfContext, viewport: scaledViewport }).promise;

    // Initialize fabric canvas on top of PDF canvas
    const fabricCanvasEl = document.getElementById(`fabric-canvas-${i}`) as HTMLCanvasElement;
    const fabricCanvas = new fabric.Canvas(fabricCanvasEl, {
      selection: false,
      width: scaledViewport.width,
      height: scaledViewport.height,
      // Make the Fabric canvas transparent so the PDF canvas below is visible
      backgroundColor: 'transparent'
    });

    // On click, show annotation menu exactly at pointer position
    fabricCanvas.on('mouse:down', (opt) => {
      if (!opt.pointer) return;
      this.currentCanvas = fabricCanvas;
      this.currentPointer = opt.pointer;
      const event = opt.e as MouseEvent;
      this.menuX = event.clientX;
      this.menuY = event.clientY;
      this.showAnnotationMenu = true;
    });

    this.fabricCanvases.push(fabricCanvas);
  }
}

  setAnnotationMode(mode: 'text' | 'date' | 'image') {
    this.annotationMode = mode;
    this.showAnnotationMenu = false;

    if (!this.currentCanvas || !this.currentPointer) return;

    switch (mode) {
      case 'text':
        const text = new fabric.Textbox('Sample Text', {
          left: this.currentPointer.x,
          top: this.currentPointer.y,
          fontSize: 16,
          fill: 'black',
          editable: true,
        });
        this.currentCanvas.add(text);
        this.currentCanvas.setActiveObject(text);
        text.enterEditing();
        this.currentCanvas.requestRenderAll();
        break;

      case 'date':
        const dateText = new fabric.Textbox(new Date().toLocaleDateString(), {
          left: this.currentPointer.x,
          top: this.currentPointer.y,
          fontSize: 16,
          fill: 'black',
          editable: false,
        });
        this.currentCanvas.add(dateText);
        this.currentCanvas.requestRenderAll();
        break;

      case 'image':
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/png';
        input.style.display = 'none';

        input.onchange = (event: any) => {
          const file = event.target.files?.[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = async () => {
              const dataUrl = reader.result as string;
              const img = await fabric.Image.fromURL(dataUrl, { crossOrigin: 'anonymous' });
              img.set({
                left: this.currentPointer.x,
                top: this.currentPointer.y,
                scaleX: 0.3,
                scaleY: 0.3,
              });
              this.currentCanvas!.add(img);
              this.currentCanvas!.requestRenderAll();
            };
            reader.readAsDataURL(file);
          }
        };

        document.body.appendChild(input);
        input.click();
        document.body.removeChild(input);
        break;

    }
  }

  onImageSelected(event: any) {
    const file = event.target.files?.[0];
    if (file) {
      this.selectedImage = file;
    }
  }

  async submitAnnotatedPdf() {
    try {
      const pdfBytes = await this.originalPdfFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(pdfBytes);

      for (let i = 0; i < this.fabricCanvases.length; i++) {
        const fabricCanvas = this.fabricCanvases[i];
        const page = pdfDoc.getPage(i);

        const pngDataUrl = fabricCanvas.toDataURL({ format: 'png', multiplier:1 });
        const pngBytes = await fetch(pngDataUrl).then((r) => r.arrayBuffer());
        const pngImage = await pdfDoc.embedPng(pngBytes);
        const { width, height } = page.getSize();

        page.drawImage(pngImage, {
          x: 0,
          y: 0,
          width,
          height,
        });
      }

      const modifiedPdfBytes = await pdfDoc.save();

      const blob = new Blob([modifiedPdfBytes as any], { type: 'application/pdf' });
      const formData = new FormData();
      formData.append('file', blob, 'annotated.pdf');
      formData.append('email', this.userEmail);

      this.docusignService.sendDocument(formData).subscribe({
        next: (res) => {
          this.util.toastr('PDF uploaded and email sent successfully!', false); 
          this.goBack();
        },
        error: (err) => {
          this.util.toastr('Failed to upload PDF to server.', true);
        },
      });
      // const url = URL.createObjectURL(blob);

      // const a = document.createElement('a');
      // a.href = url;
      // a.download = 'annotated_document.pdf';
      // a.click();
      // URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error creating annotated PDF', error);
      this.util.toastr('Failed to create annotated PDF.', true);
    }
  }

  closeMenu() {
    this.showAnnotationMenu = false;
  }

  goBack(){
    this.router.navigate(['/home/docusign']);
  }
}
