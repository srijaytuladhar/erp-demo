import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AmountUtilService {

  constructor() { }

  public amountInWords(amount: number, linebreak: boolean): string {
  const ones = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine',
    'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen',
    'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const convertToWords = (num: number): string => {
    if (num === 0) return 'zero';
    if (num < 20) return ones[num];
    if (num < 100) {
      const ten = Math.floor(num / 10);
      const unit = num % 10;
      return tens[ten] + (unit ? '-' + ones[unit].toLowerCase() : '');
    }
    if (num < 1000) {
      return ones[Math.floor(num / 100)] + ' hundred' + (num % 100 ? ' and ' + convertToWords(num % 100) : '');
    }
    if (num < 100000) {
      return convertToWords(Math.floor(num / 1000)) + ' thousand' + (num % 1000 ? ' ' + convertToWords(num % 1000) : '');
    }
    if (num < 10000000) {
      return convertToWords(Math.floor(num / 100000)) + ' lakh' + (num % 100000 ? ' ' + convertToWords(num % 100000) : '');
    }
    return convertToWords(Math.floor(num / 10000000)) + ' crore' + (num % 10000000 ? ' ' + convertToWords(num % 10000000) : '');
  };

  const rupees = Math.floor(amount);
  const paisa = Math.round((amount - rupees) * 100);

  const rupeesPart = convertToWords(rupees) + ' rupee' + (rupees !== 1 ? 's' : '');
  const paisaPart = paisa ? ' and ' + convertToWords(paisa) + ' paisa' : '';
  let words = (rupeesPart + paisaPart).trim();

  // Make only the first letter uppercase, rest lowercase
  words = words.charAt(0).toUpperCase() + words.slice(1).toLowerCase();

  if (linebreak) {
    return this.insertLineBreaks(words);
  } else {
    return words.replace(/\s+/g, ' ');
  }
}

  
  private convertTwoDigit(num: number, ones: string[], teens: string[], tens: string[]): string {
    if (num < 10) return ones[num];
    if (num > 10 && num < 20) return teens[num - 11];
    const ten = Math.floor(num / 10);
    const one = num % 10;
    return tens[ten] + (one ? ' ' + ones[one] : '');
  }

  private insertLineBreaks(text: string): string {
    const words = text.split(/\s+/);
    const result = [];
  
    for (let i = 0; i < words.length; i++) {
      result.push(words[i]);
      if ((i + 1) % 10 === 0 && i !== words.length - 1) {
        result.push('<br>');
      }
    }
  
    return result.join(' ');
  }
}
