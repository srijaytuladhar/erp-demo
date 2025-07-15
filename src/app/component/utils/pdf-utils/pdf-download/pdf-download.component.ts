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
    // Target the div by ID
    // Target the div by ID
    const content = document.getElementById(id);   
    const originalBackground = content.style.backgroundImage;
    const originalBorder = content.style.border;

    if (content) {
      content.style.backgroundImage = 'none';
      content.style.border = 'none';
      // Use html2canvas to capture the content as an image
      html2canvas(content).then((canvas) => {
        // Initialize jsPDF
        const pdf = new jsPDF();

        // Convert the canvas to image data
        const imgData = canvas.toDataURL('image/png');

        // Get the width and height of the canvas in pixels
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        // Convert canvas dimensions from pixels to millimeters (1px = 0.264583mm)
        const pdfWidth = 595 * 0.264583; // Width in mm
        const pdfHeight = 842 * 0.264583; // Height in mm

        // Set the PDF page size to match the content's size
        pdf.internal.pageSize.width = pdfWidth;
        pdf.internal.pageSize.height = pdfHeight;  
        // Add the image to the PDF (Top-left corner at 0,0, with the width and height of the div)
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        content.style.backgroundImage = originalBackground;
        content.style.border = originalBorder;

        // Save the generated PDF
        pdf.save('generated-file.pdf');
      });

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
    }
  }
}
