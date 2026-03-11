import { Injectable } from '@angular/core';
import { StoreRequisitionDto } from '../model/store-requistion-dto';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PathConstant } from '../config/path-constant';
import { ServerResponse } from '../model/server-response-dto';

@Injectable({
  providedIn: 'root',
})
export class StoreRequisitionService {
  constructor(private _http: HttpClient) { }

  fetchAllStore() {
    return this._http.get<StoreRequisitionDto[]>(
      PathConstant.API_ENDPOINT + 'store-requisition'
    );
  }
  fetchById(id: number) {
    return this._http.get<StoreRequisitionDto>(
      PathConstant.API_ENDPOINT + 'store-requisition/' + id
    );
  }

  saveStoreRequisition(storeRequistion: StoreRequisitionDto) {
    // const headers = new HttpHeaders({
    //   'Authorization': 'Bearer ' + localStorage.getItem('token'),
    //   'Content-Type': 'application/json'
    // });
    return this._http.post<String[]>(
      PathConstant.API_ENDPOINT + 'store-requisition/create',
      storeRequistion
    );
  }

  editStoreRequisition(storeRequistion: StoreRequisitionDto, id: number) {
    return this._http.post<ServerResponse>(
      PathConstant.API_ENDPOINT + 'store-requisition/edit/' + id,
      storeRequistion
    );
  }

  returnBorrowedItems(id: number) {
    return this._http.post<ServerResponse>(
      PathConstant.API_ENDPOINT + 'store-requisition/' + id + '/return',
      {}
    );
  }
}
