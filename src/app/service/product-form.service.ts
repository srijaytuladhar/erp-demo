import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductRequestFormComponent } from '../component/product-request-form/product-request-form.component';
import { ProductRequestFormDto } from '../model/productRequestForm-dto';
import { productRequestDto } from '../model/productRequest-dto';
import { adminActionDto } from '../model/adminAction-dto';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class ProductFormService {

  constructor(private _http:HttpClient) { }
  fetchProductList(){
    return this._http.get<ProductRequestFormDto[]>(PathConstant.API_ENDPOINT + 'product-request/fetch-pr-form')
  }
  
  createproductRequest(productRequestForm:productRequestDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'product-request/request',productRequestForm)
  }
  
  adminAction(adminAction:adminActionDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'product-request/action',adminAction)
  }
}
