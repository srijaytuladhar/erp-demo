import { HttpClientModule, HttpHeaders,HttpClient } from '@angular/common/http';
import { Injectable, NgModule } from '@angular/core';
import { GoodsReceiveDto } from '../model/goodsReceive-dto';

@Injectable({
  providedIn: 'root'
})
export class GoodsReceiveNoteService {

  constructor( private _http:HttpClient) { }

  
  fetchGoodsNote(){

    // let headers = new HttpHeaders({
    //   'Content-Type': 'application/json',
    //   'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    // });
    // console.log('Fetching goods data...');
    return this._http.get<GoodsReceiveDto[]>('http://localhost:8090/goods-receive/goods-request');
  }
}
