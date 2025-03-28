import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { GoodsReceiveDto } from '../model/goodsReceive-dto';

@Injectable({
  providedIn: 'root'
})
export class GoodsReciveNoteService {

  constructor( private _http:HttpClient) { }

  
  fetchAllGoods(){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.get<GoodsReceiveDto []>('http://localhost:8090/goods-receive/goods-request',{headers:headers});
  }
}
