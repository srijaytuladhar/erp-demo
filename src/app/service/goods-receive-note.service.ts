import { HttpClientModule, HttpHeaders,HttpClient } from '@angular/common/http';
import { Injectable, NgModule } from '@angular/core';
import { GoodsReceiveDto } from '../model/goodsReceive-dto';
import { UsersDto } from '../model/users-dto';

@Injectable({
  providedIn: 'root'
})
export class GoodsReceiveNoteService {

  constructor( private _http:HttpClient) { }

  
  fetchGoodsNote(){
    return this._http.get<GoodsReceiveDto[]>('http://localhost:8090/goods-receive/goods-request');
  }
  fetchAllUsers() {
        return this._http.get<UsersDto[]>('http://localhost:8090/users');
      }
}
