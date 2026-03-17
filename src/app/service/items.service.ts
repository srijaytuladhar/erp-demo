import { Injectable } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  private readonly KEY = 'items';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllItems(): Observable<ItemsDto[]> {
    const items = this.localStorageService.getAll<ItemsDto>(this.KEY);
    return of(items).pipe(delay(500));
  }

  createItem(item: ItemsDto): Observable<any> {
    const newItem = this.localStorageService.create<ItemsDto>(this.KEY, item);
    return of({ message: 'Item created successfully', data: newItem }).pipe(delay(500));
  }

  updateItem(item: ItemsDto): Observable<any> {
    const updatedItem = this.localStorageService.update<ItemsDto>(this.KEY, item.id, item);
    return of('Item updated successfully').pipe(delay(500));
  }

  getItemById(id: number): Observable<ItemsDto> {
    const item = this.localStorageService.getById<ItemsDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(300));
    return throwError(() => new Error('Item not found'));
  }
}
