import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class TicketManagementService {

  private readonly KEY = 'tickets';

  constructor(private localStorageService: LocalStorageService) {}

  createTicket(ticket: any): Observable<any> {
    const newItem = this.localStorageService.create(this.KEY, ticket);
    return of({ message: 'Ticket created successfully', data: newItem }).pipe(delay(500));
  }

  getTickets(): Observable<any[]> {
    const tickets = this.localStorageService.getAll(this.KEY);
    return of(tickets).pipe(delay(600));
  }

  getTicket(id: number): Observable<any> {
    const ticket = this.localStorageService.getById(this.KEY, id);
    if (ticket) return of(ticket).pipe(delay(400));
    return throwError(() => new Error('Ticket not found'));
  }

  updateStatus(id: number, status: string): Observable<any> {
    this.localStorageService.update(this.KEY, id, { status });
    return of({ message: 'Status updated successfully' }).pipe(delay(500));
  }

  addComment(comment: { message: string; ticketId: number }): Observable<any> {
    // Mock adding comment
    return of({ message: 'Comment added successfully' }).pipe(delay(300));
  }

  updateComment(comment: {id: number, message: string}): Observable<any> {
    // Mock updating comment
    return of({ message: 'Comment updated successfully' }).pipe(delay(300));
  }
}
