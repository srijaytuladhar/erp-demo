import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { ProgramProcurementAdvanceRequestDto } from '../model/program-procurement-advance-request-dto';

@Injectable({
  providedIn: 'root'
})
export class ProgramProcurementAdvanceRequestService {

  private readonly KEY = 'procurement_requests';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllProgramProcurementAdvanceRequest(status?: string): Observable<ProgramProcurementAdvanceRequestDto[]> {
    let requests = this.localStorageService.getAll<ProgramProcurementAdvanceRequestDto>(this.KEY);
    if (status) {
      requests = requests.filter(r => r.status === status);
    }
    return of(requests).pipe(delay(600));
  }

  createProgramProcurementAdvanceRequest(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto): Observable<any> {
    const newItem = this.localStorageService.create<ProgramProcurementAdvanceRequestDto>(this.KEY, programProcurementAdvanceRequest);
    return of({ message: 'Request created successfully', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<ProgramProcurementAdvanceRequestDto> {
    const item = this.localStorageService.getById<ProgramProcurementAdvanceRequestDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Request not found'));
  }

  updateProgramProcurementAdvanceRequest(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto): Observable<any> {
    this.localStorageService.update(this.KEY, programProcurementAdvanceRequest.id, programProcurementAdvanceRequest);
    return of({ message: 'Request updated successfully' }).pipe(delay(500));
  }
}
