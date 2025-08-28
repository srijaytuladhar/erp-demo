import { Component } from '@angular/core';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
declare var html2pdf: any;

@Component({
  selector: 'app-pdf-download',
  imports: [],
  templateUrl: './pdf-download.component.html',
  styleUrl: './pdf-download.component.css'
})
export class PdfDownloadComponent {

// public convertToPDF(id: string): void {
//   const content = document.getElementById(id);
//   if (!content) return;

//   const originalBackground = content.style.backgroundImage;
//   const originalBorder = content.style.border;

//   content.style.backgroundImage = 'none';
//   content.style.border = 'none';

//   html2canvas(content, { scale: 2, useCORS: true }).then((canvas) => {
//     const pdf = new jsPDF('p', 'mm', 'a4');
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = pdf.internal.pageSize.getHeight();

//     const imgWidth = pdfWidth;
//     const imgHeight = (canvas.height * pdfWidth) / canvas.width;

//     let yOffset = 0;
//     const pageHeightPx = (pdfHeight * canvas.width) / pdfWidth; // PDF height in canvas pixels

//     while (yOffset < canvas.height) {
//       // Slice the canvas for the current page
//       const sliceHeight = Math.min(pageHeightPx, canvas.height - yOffset);

//       const pageCanvas = document.createElement('canvas');
//       pageCanvas.width = canvas.width;
//       pageCanvas.height = sliceHeight;

//       const ctx = pageCanvas.getContext('2d');
//       ctx?.drawImage(
//         canvas,
//         0,
//         yOffset,
//         canvas.width,
//         sliceHeight,
//         0,
//         0,
//         canvas.width,
//         sliceHeight
//       );

//       const imgData = pageCanvas.toDataURL('image/jpeg', 0.98);
//       const pageImgHeight = (sliceHeight * pdfWidth) / canvas.width;

//       pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, pageImgHeight);

//       yOffset += sliceHeight;

//       // Only add a new page if there is more content left
//       if (yOffset < canvas.height) {
//         pdf.addPage();
//       }
//     }

//     // Restore original styles
//     content.style.backgroundImage = originalBackground;
//     content.style.border = originalBorder;

//     pdf.save('generated-file.pdf');
//   });
// }



public convertToPDF(id: string): void {
  const element = document.getElementById(id);
  if (!element) return;
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0'); // months are 0-based
  const dd = String(today.getDate()).padStart(2, '0');

  const formatted = `${yyyy}-${mm}-${dd}`;
  const opt = {
    margin: [10, 0, 0, 0], // mm
    
    filename: 'generated-file-' + formatted + '.pdf',
    image: { type: 'jpeg', quality: 1 },
    html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
    jsPDF: { unit: 'mm', format: '', orientation: 'p' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  // Directly generate PDF without manually scaling
  html2pdf()
    .set(opt)
    .from(element)
    .save();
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