import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AmountUtilService } from '../../utils/amount-utils/amount-util.service';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
@Component({
  selector: 'app-cheque-generator',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  ],
  templateUrl: './cheque-generator.component.html',
  styleUrl: './cheque-generator.component.css',
  providers: [AmountUtilService],
})
export class ChequeGeneratorComponent implements OnInit {
  form: FormGroup;
  formattedDate = '';

  constructor(
    private fb: FormBuilder,
    private amountUtils: AmountUtilService
  ) {}

  ngOnInit(): void {
    this.generateDate();
    this.form = this.fb.group({
      payAgainst: [''],
      amount: [''],

      // payAgainst: ['Siza Pvt Ltd.'],
      // amount: ['20000.00'],
    });
  }

  generateDate() {
    const date = new Date(); // or your date object
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
    const year = date.getFullYear();

    this.formattedDate = `${day}${month}${year}`;
  }

  amountInWords(amount: any) {
    if (amount === '' || amount === undefined || amount === null) {
      return 'XXX XXX XXXXX';
    }
    if (amount > 999999999) {
      return 'Invalid Amount';
    }
    return this.amountUtils.amountInWords(amount, true) + ' only';
  }

  getAmount(amount: any): string {
    if (amount === '' || amount === undefined || amount === null) {
      return 'NPR XXX';
    } else {
      const formattedAmount = this.formatIndianNumberingSystem(+amount);
      return 'NPR ' + formattedAmount;
    }
  }

  adjustAmountSize(amount): boolean {
    if (amount > 99999) {
      return true;
    }
    return false;
  }

  formatIndianNumberingSystem(x: number): string {
    const fixed = x.toFixed(2); // ensures two decimal places always
    const parts = fixed.split('.');
    let integerPart = parts[0];
    const decimalPart = '.' + parts[1];

    let lastThree = integerPart.slice(-3);
    const otherNumbers = integerPart.slice(0, -3);

    if (otherNumbers !== '') {
      lastThree = ',' + lastThree;
    }

    const formatted =
      otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

    return formatted + decimalPart;
  }

  test() {
    const content = document.getElementById('content-to-pdf');
    content.style.backgroundColor = 'none';
    content.style.backgroundImage = 'url("opac.png")';
    content.style.backgroundImage = 'url("./opac.png")';
  }

  public convertToPDF(): void {
    // Target the div by ID
    const content = document.getElementById('content-to-pdf');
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
