import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AmountUtilService {

  constructor() { }

  public amountInWords(amount: number, linebreak: boolean): string {
    const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
    const teens = ["Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
    const tens = ["", "Ten", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  
    if (amount === 0) return "Zero";
  
    if (typeof amount !== 'number') amount = parseFloat(amount);
  
    const numStr = amount.toString();
    const [integerPart] = numStr.split('.');
    const num = parseInt(integerPart);
  
    const crore = Math.floor(num / 10000000);
    const lakh = Math.floor((num % 10000000) / 100000);
    const thousand = Math.floor((num % 100000) / 1000);
    const hundred = Math.floor((num % 1000) / 100);
    const rest = num % 100;
  
    let words = '';
  
    if (crore) words += this.convertTwoDigit(crore, ones, teens, tens) + ' Crore ';
    if (lakh) words += this.convertTwoDigit(lakh, ones, teens, tens) + ' Lakh ';
    if (thousand) words += this.convertTwoDigit(thousand, ones, teens, tens) + ' Thousand ';
    if (hundred) words += ones[hundred] + ' Hundred ';
    if (rest > 0) {
      if (words !== '') words += 'and ';
      words += this.convertTwoDigit(rest, ones, teens, tens);
    }
    if (linebreak) {
      return this.insertLineBreaks(words.trim());
    } else {
      return words.trim().replace(/\s+/g, ' ');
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
