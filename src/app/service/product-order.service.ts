import { Injectable } from '@angular/core';
import { ProductOrderFormDto } from '../model/productOrder-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ProductOrderService {
  
  private readonly KEY = 'product_orders';

  constructor(private localStorageService: LocalStorageService) { }

  fetchProductOrderList(): Observable<ProductOrderFormDto[]> {
    const data = this.localStorageService.getAll<ProductOrderFormDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  createProductOrder(productOrderForm: ProductOrderFormDto): Observable<any> {
    const newItem = this.localStorageService.create<ProductOrderFormDto>(this.KEY, productOrderForm);
    return of({ message: 'Product order created successfully', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<ProductOrderFormDto> {
    const item = this.localStorageService.getById<ProductOrderFormDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Order not found'));
  }

  createGrn(id: number): Observable<any> {
    this.localStorageService.update(this.KEY, id, { proceededToGrn: true, status: 'GRN_CREATED' });
    return of({ message: 'GRN created successfully' }).pipe(delay(500));
  }

  updateProductOrder(payload: ProductOrderFormDto): Observable<any> {
    this.localStorageService.update(this.KEY, payload.id, payload);
    return of('Order updated successfully').pipe(delay(500));
  }
}
