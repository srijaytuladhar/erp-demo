import { Component } from '@angular/core';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-sign-docusign',
  imports: [],
  templateUrl: './sign-docusign.component.html',
  styleUrl: './sign-docusign.component.css'
})
export class SignDocusignComponent {
  // TODO: repla
   replacementMap: { [tag: string]: string } = {
    '[[DATE]]': new Date().toLocaleDateString(),
    '[[SIGNATURE]]': '====SIZA====',
    '[[NAME]]': 'Srijay Tuladhar',
  };

  async onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    const buffer = await file.arrayBuffer();
    const uint8Array = new Uint8Array(buffer);

    try {
      const pdfDoc = await PDFDocument.load(uint8Array);

      // Read the metadata where we stored invisible tags
      const metadata = pdfDoc.getTitle();
      if (!metadata) {
        alert('No tag metadata found in the PDF.');
        return;
      }

      const invisibleTags: { page: number; x: number; y: number; tag: string }[] = JSON.parse(metadata);
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

      for (const tag of invisibleTags) {
        const page = pdfDoc.getPage(tag.page);
        const replacementText = this.replacementMap[tag.tag] || '';
        if (!replacementText) continue;

        page.drawText(replacementText, {
          x: tag.x,
          y: tag.y,
          size: 12,
          font,
          color: rgb(0, 0, 0),
        });
      }

      // Clear metadata after replacing
      pdfDoc.setTitle('');

      const updatedPdfBytes = await pdfDoc.save();
      saveAs(new Blob([updatedPdfBytes], { type: 'application/pdf' }), 'pdf-with-replaced-tags.pdf');
      alert('✅ PDF downloaded with replaced tags!');
    } catch (error) {
      console.error('Error replacing tags:', error);
      alert('Something went wrong replacing tags.');
    }
  }
}
