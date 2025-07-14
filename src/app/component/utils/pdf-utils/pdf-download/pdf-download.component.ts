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
    const content = document.getElementById(id);
    const originalBackground = content.style.backgroundImage;
    const originalBorder = content.style.border;

    if (content) {
      const originalBackground = content.style.backgroundImage;
      const originalBorder = content.style.border;

      // Temporarily remove styles that may interfere
      content.style.backgroundImage = 'none';
      content.style.border = 'none';

      html2canvas(content, { scale: 2, useCORS: true }).then((canvas) => {
        const pdf = new jsPDF('p', 'mm', 'a4');

        const margin = 15; // 1.5 cm
        const pageWidth = 210;
        const pageHeight = 297;
        const contentWidth = pageWidth - margin * 2;
        const contentHeight = pageHeight - margin * 2;

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;

        const pxPerMm = canvasWidth / contentWidth;
        const pageHeightPx = contentHeight * pxPerMm;

        let renderedHeight = 0;
        let pageNumber = 1;

        while (renderedHeight < canvasHeight) {
          const sliceHeight = Math.min(pageHeightPx, canvasHeight - renderedHeight);

          const pageCanvas = document.createElement('canvas');
          pageCanvas.width = canvasWidth;
          pageCanvas.height = sliceHeight;

          const ctx = pageCanvas.getContext('2d');
          if (!ctx) {
            console.error('Failed to get 2D context.');
            return;
          }

          // Draw current slice
          ctx.clearRect(0, 0, canvasWidth, sliceHeight);
          ctx.drawImage(
            canvas,
            0, renderedHeight, canvasWidth, sliceHeight,
            0, 0, canvasWidth, sliceHeight
          );

          const imgData = pageCanvas.toDataURL('image/png');
          const imgHeight = sliceHeight / pxPerMm;

          if (renderedHeight > 0) {
            pdf.addPage();
          }

          // Add image to PDF
          pdf.addImage(imgData, 'PNG', margin, margin, contentWidth, imgHeight);

          renderedHeight += sliceHeight;
          pageNumber++;
        }

        // Restore styles
        content.style.backgroundImage = originalBackground;
        content.style.border = originalBorder;

        pdf.save('generated-file.pdf');
      });
    }
  }
}
