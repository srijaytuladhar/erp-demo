import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AmountUtilService } from '../../utils/amount-utils/amount-util.service';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-cheque-generator',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, ReactiveFormsModule],
  templateUrl: './cheque-generator.component.html',
  styleUrl: './cheque-generator.component.css',
  providers: [AmountUtilService]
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
    return this.amountUtils.amountInWords(amount, true) + ' Only';
  }

  getAmount(amount: any): string {
    if (amount === '' || amount === undefined || amount === null) {
      return 'NPR XXX';
    } else {
      return 'NPR ' + amount;
    }
  }
}
