import { Injectable } from '@angular/core';
import { StoreRequisitionDto } from '../model/store-requistion-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root',
})
export class StoreRequisitionService {
  
  private readonly KEY = 'store_requisitions';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllStore(): Observable<StoreRequisitionDto[]> {
    const data = this.localStorageService.getAll<StoreRequisitionDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  fetchById(id: number): Observable<StoreRequisitionDto> {
    const item = this.localStorageService.getById<StoreRequisitionDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Requisition not found'));
  }

  saveStoreRequisition(storeRequistion: StoreRequisitionDto): Observable<any> {
    const newItem = this.localStorageService.create<StoreRequisitionDto>(this.KEY, storeRequistion);
    return of(['Requisition saved successfully']).pipe(delay(500));
  }

  editStoreRequisition(storeRequistion: StoreRequisitionDto, id: number): Observable<any> {
    const updated = this.localStorageService.update<StoreRequisitionDto>(this.KEY, id, storeRequistion);
    return of({ message: 'Requisition updated successfully' }).pipe(delay(500));
  }

  returnBorrowedItems(id: number): Observable<any> {
    this.localStorageService.update(this.KEY, id, { isReturned: true, status: 'RETURNED' });
    return of({ message: 'Items returned successfully' }).pipe(delay(500));
  }
}
