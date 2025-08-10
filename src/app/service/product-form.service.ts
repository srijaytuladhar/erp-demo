import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductRequestFormDto } from '../model/productRequestForm-dto';
import { adminActionDto } from '../model/adminAction-dto';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductFormService {

  constructor(private _http:HttpClient) { }
  fetchProductList(): Observable<ProductRequestFormDto[]>{
    return this._http.get<ProductRequestFormDto[]>(PathConstant.API_ENDPOINT + 'product-request/fetch-pr-form')
  }

  createproductRequest(productRequestForm:ProductRequestFormDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'product-request/request',productRequestForm)
  }

  adminAction(adminAction:adminActionDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'product-request/action',adminAction)
  }

  fetchById(id: number): Observable<ProductRequestFormDto> {
      return this._http.get<ProductRequestFormDto>(PathConstant.API_ENDPOINT + `product-request/${id}`);
    }

  update(payload: ProductRequestFormDto): Observable<any> {
    return this._http.put<String>(PathConstant.API_ENDPOINT + 'product-request/edit', payload);
  }
}
