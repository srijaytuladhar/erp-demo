import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductRequestFormComponent } from '../component/product-request-form/product-request-form.component';
import { ProductRequestFormDto } from '../model/productRequestForm-dto';
import { productRequestDto } from '../model/productRequest-dto';
import { adminActionDto } from '../model/adminAction-dto';

@Injectable({
  providedIn: 'root'
})
export class ProductFormService {

  constructor(private _http:HttpClient) { }
  fetchProductList(){
    return this._http.get<ProductRequestFormDto[]>('http://localhost:8090/product-request/fetch-pr-form')
  }
  
  createproductRequest(productRequestForm:productRequestDto){
    return this._http.post<String>('http://localhost:8090/product-request/request',productRequestForm)
  }
  
  adminAction(adminAction:adminActionDto){
    return this._http.post<String>('http://localhost:8090/product-request/action',adminAction)
  }
}
