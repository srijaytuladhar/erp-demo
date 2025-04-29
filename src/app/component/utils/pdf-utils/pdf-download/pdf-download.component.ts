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
        const pdfWidth = canvasWidth * 0.264583; // Width in mm
        const pdfHeight = canvasHeight * 0.264583; // Height in mm
  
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
    }
  }
}
