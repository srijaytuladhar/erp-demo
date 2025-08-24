import { Component } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

@Component({
  selector: 'app-pdf-download',
  imports: [],
  templateUrl: './pdf-download.component.html',
  styleUrl: './pdf-download.component.css'
})
export class PdfDownloadComponent {

public convertToPDF(id: string): void {
  const content = document.getElementById(id);   
  if (!content) return;

  const originalBackground = content.style.backgroundImage;
  const originalBorder = content.style.border;

  content.style.backgroundImage = 'none';
  content.style.border = 'none';

  html2canvas(content, { scale: 2 }).then((canvas) => {
    const imgData = canvas.toDataURL('image/jpeg', 0.9);

    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    // Scale canvas to fit PDF width
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    // First page
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
    heightLeft -= pdfHeight;

    // Additional pages
    while (heightLeft > 0) {
      position -= pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
    }

    const totalPages = (pdf as any).internal?.getNumberOfPages?.() ?? 1;
    if (totalPages > 1) {
      (pdf as any).deletePage?.(totalPages);
    }

    // Restore styles
    content.style.backgroundImage = originalBackground;
    content.style.border = originalBorder;

    pdf.save('generated-file.pdf');
  });
}
}
// const content = document.getElementById(id);
    // const originalBackground = content.style.backgroundImage;
    // const originalBorder = content.style.border;

    // if (content) {
    //   const originalBackground = content.style.backgroundImage;
    //   const originalBorder = content.style.border;

    //   // Temporarily remove styles that may interfere
    //   content.style.backgroundImage = 'none';
    //   content.style.border = 'none';

    //   html2canvas(content, { scale: 2, useCORS: true }).then((canvas) => {
    //     const pdf = new jsPDF('p', 'mm', 'a4');

    //     const margin = 15; // 1.5 cm
    //     const pageWidth = 210;
    //     const pageHeight = 297;
    //     const contentWidth = pageWidth - margin * 2;
    //     const contentHeight = pageHeight - margin * 2;

    //     const canvasWidth = canvas.width;
    //     const canvasHeight = canvas.height;

    //     const pxPerMm = canvasWidth / contentWidth;
    //     const pageHeightPx = contentHeight * pxPerMm;

    //     let renderedHeight = 0;
    //     let pageNumber = 1;

    //     while (renderedHeight < canvasHeight) {
    //       const sliceHeight = Math.min(pageHeightPx, canvasHeight - renderedHeight);

    //       const pageCanvas = document.createElement('canvas');
    //       pageCanvas.width = canvasWidth;
    //       pageCanvas.height = sliceHeight;

    //       const ctx = pageCanvas.getContext('2d');
    //       if (!ctx) {
    //         console.error('Failed to get 2D context.');
    //         return;
    //       }

    //       ctx.clearRect(0, 0, canvasWidth, sliceHeight);
    //       ctx.drawImage(
    //         canvas,
    //         0, renderedHeight, canvasWidth, sliceHeight,
    //         0, 0, canvasWidth, sliceHeight
    //       );

    //       const imgData = pageCanvas.toDataURL('image/png');
    //       const imgHeight = sliceHeight / pxPerMm;

    //       if (renderedHeight > 0) {
    //         pdf.addPage();
    //       }

    //       pdf.addImage(imgData, 'PNG', margin, margin, contentWidth, imgHeight);

    //       renderedHeight += sliceHeight;
    //       pageNumber++;
    //     }

    //     content.style.backgroundImage = originalBackground;
    //     content.style.border = originalBorder;

    //     pdf.save('generated-file.pdf');
    //   });