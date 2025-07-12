import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class TicketManagementService {

  private baseUrl = PathConstant.API_ENDPOINT;

  constructor(private http: HttpClient) {}

  createTicket(ticket: any) {
    return this.http.post(`${this.baseUrl}api/ticket`, ticket);
  }

  getTickets(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}api/ticket`);
  }

  getTicket(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}api/ticket/${id}`);
  }

  updateStatus(id: number, status: string): Observable<any> {
    return this.http.post(`${this.baseUrl}api/ticket/${id}/status`, { status });
  }

  addComment(comment: { message: string; ticketId: number }): Observable<any> {
  return this.http.post(`${this.baseUrl}comment/create`, comment);
}

  updateComment(comment: {id: number, message: string}): Observable<any> {
    return this.http.post(`${this.baseUrl}comment/update`, comment);
  }
}
