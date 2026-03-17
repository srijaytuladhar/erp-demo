import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { TravelExpenseDto } from '../model/travel-expense-report-dto';

@Injectable({
  providedIn: 'root'
})
export class TravelExpenseReportService {

  private readonly KEY = 'travel_expenses';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllTravelExpense(status?: string): Observable<TravelExpenseDto[]> {
    let expenses = this.localStorageService.getAll<TravelExpenseDto>(this.KEY);
    if (status) {
      expenses = expenses.filter(e => e.status === status);
    }
    return of(expenses).pipe(delay(600));
  }

  createTravelExpense(travelExpense: TravelExpenseDto): Observable<any> {
    const newItem = this.localStorageService.create<TravelExpenseDto>(this.KEY, travelExpense);
    return of({ message: 'Expense report created', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<TravelExpenseDto> {
    const item = this.localStorageService.getById<TravelExpenseDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Expense report not found'));
  }

  updateTravelExpense(travelExpense: TravelExpenseDto): Observable<any> {
    this.localStorageService.update(this.KEY, travelExpense.id, travelExpense);
    return of({ message: 'Expense report updated' }).pipe(delay(500));
  }

  uploadAttachment(expenseId: number, file: File, documentType: string): Observable<any> {
    return of({ message: 'Attachment uploaded' }).pipe(delay(500));
  }

  downloadAttachment(attachmentId: number): Observable<Blob> {
    return of(new Blob()).pipe(delay(400));
  }

  deleteAttachment(attachmentId: number): Observable<any> {
    return of({ message: 'Attachment deleted' }).pipe(delay(400));
  }
}
