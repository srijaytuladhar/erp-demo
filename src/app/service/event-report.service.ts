import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { EventReportDto } from '../model/event-report-dto';

@Injectable({
  providedIn: 'root'
})
export class EventReportService {

  private readonly KEY = 'event_reports';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllEventReport(status?: string): Observable<EventReportDto[]> {
    let reports = this.localStorageService.getAll<EventReportDto>(this.KEY);
    if (status) {
      reports = reports.filter(r => r.status === status);
    }
    return of(reports).pipe(delay(600));
  }

  createEventReport(report: EventReportDto): Observable<any> {
    const newItem = this.localStorageService.create<EventReportDto>(this.KEY, report);
    return of({ message: 'Event report created successfully', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<EventReportDto> {
    const item = this.localStorageService.getById<EventReportDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Event report not found'));
  }

  updateEventReport(report: EventReportDto): Observable<any> {
    this.localStorageService.update(this.KEY, report.id, report);
    return of({ message: 'Event report updated successfully' }).pipe(delay(500));
  }
}
