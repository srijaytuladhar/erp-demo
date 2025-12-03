import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductOrderFormDto } from '../model/productOrder-dto';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductOrderService {
  constructor(private _http:HttpClient) { }


  fetchProductOrderList():Observable<ProductOrderFormDto[]>{
    return this._http.get<ProductOrderFormDto[]>(PathConstant.API_ENDPOINT+'product-order')
  }

  createProductOrder(productOrderForm:ProductOrderFormDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT+'product-order/request',productOrderForm, {headers: headers})
  }
  fetchById(id:number):Observable<ProductOrderFormDto>{
    return this._http.get<ProductOrderFormDto>(PathConstant.API_ENDPOINT+`product-order/${id}`)
  }

  createGrn(id: number) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });

    const url = `${PathConstant.API_ENDPOINT}product-order/request/${id}`;

    return this._http.post<ServerResponse>(url, null, { headers });
  }

  updateProductOrder(payload: ProductOrderFormDto) {
    return this._http.post<String>(PathConstant.API_ENDPOINT + 'product-order/edit', payload);
  }
}
