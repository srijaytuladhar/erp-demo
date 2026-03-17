import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { ProductRequestFormDto } from '../model/productRequestForm-dto';
import { adminActionDto } from '../model/adminAction-dto';

@Injectable({
  providedIn: 'root'
})
export class ProductFormService {

  private readonly KEY = 'product_requests';

  constructor(private localStorageService: LocalStorageService) { }

  fetchProductList(): Observable<ProductRequestFormDto[]> {
    const data = this.localStorageService.getAll<ProductRequestFormDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  createproductRequest(productRequestForm: ProductRequestFormDto): Observable<any> {
    const newItem = this.localStorageService.create<ProductRequestFormDto>(this.KEY, productRequestForm);
    return of({ message: 'Request created successfully', data: newItem }).pipe(delay(500));
  }

  adminAction(adminAction: adminActionDto): Observable<any> {
    // Mock admin action
    return of({ message: 'Action processed' }).pipe(delay(500));
  }

  fetchById(id: number): Observable<ProductRequestFormDto> {
    const item = this.localStorageService.getById<ProductRequestFormDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Request not found'));
  }

  update(payload: ProductRequestFormDto): Observable<any> {
    this.localStorageService.update(this.KEY, payload.id, payload);
    return of('Request updated successfully').pipe(delay(500));
  }
}
