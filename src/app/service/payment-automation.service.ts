import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { PaymentAutomationDto } from '../model/payment-automation-dto';

@Injectable({
  providedIn: 'root'
})
export class PaymentAutomationService {

  private readonly KEY = 'payments';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllPayments(): Observable<PaymentAutomationDto[]> {
    const data = this.localStorageService.getAll<PaymentAutomationDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  verifyPayment(id: number): Observable<any> {
    this.localStorageService.update(this.KEY, id, { status: 'VERIFIED' });
    return of({ message: 'Payment verified successfully' }).pipe(delay(500));
  }

  confirmPayment(id: number, payload: PaymentAutomationDto): Observable<any> {
    this.localStorageService.update(this.KEY, id, { ...payload, status: 'CONFIRMED' });
    return of({ message: 'Payment confirmed successfully' }).pipe(delay(500));
  }
}
