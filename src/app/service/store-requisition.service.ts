import { Injectable } from '@angular/core';
import { StoreRequisitionDto } from '../model/store-requistion-dto';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StoreRequisitionService {

  constructor(private _http:HttpClient) { }
  
  

  fetchAllStore(){
    return this._http.get<StoreRequisitionDto []>('http://localhost:8090/store-requisition')
  }
  fetchById(id: number){
    return this._http.get<StoreRequisitionDto>('http://localhost:8090/store-requisition/' + id)
  }

  saveStoreRequisition(storeRequistion:StoreRequisitionDto){
    // const headers = new HttpHeaders({
    //   'Authorization': 'Bearer ' + localStorage.getItem('token'),
    //   'Content-Type': 'application/json'
    // });
    return this._http.post<String []>('http://localhost:8090/store-requisition/create',storeRequistion);
  }
}
