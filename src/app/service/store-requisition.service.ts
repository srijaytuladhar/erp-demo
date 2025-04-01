import { Injectable } from '@angular/core';
import { StoreRequisitionDto } from '../model/store-requistion-dto';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StoreRequisitionService {

  constructor(private _http:HttpClient) { }

  fetchAllStore(){
    return this._http.get<StoreRequisitionDto []>('http://localhost:8090/store-requisition')
  }

  saveStoreRequisition(storeRequistion:StoreRequisitionDto){
    return this._http.post<String>('http://localhost:8090/store-requisition/create',storeRequistion)
  }
}
