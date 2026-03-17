import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { GoodsReciveNoteDto } from '../model/goodsReceive-dto';

@Injectable({
  providedIn: 'root'
})
export class GoodsReceiveNoteService {  
  
  private readonly KEY = 'grns';

  constructor(private localStorageService: LocalStorageService) { }

  fetchProductOrderList(): Observable<GoodsReciveNoteDto[]> {
    const data = this.localStorageService.getAll<GoodsReciveNoteDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  fetchById(id: number): Observable<GoodsReciveNoteDto> {
    const item = this.localStorageService.getById<GoodsReciveNoteDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('GRN not found'));
  }
}
