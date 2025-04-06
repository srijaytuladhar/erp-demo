import { HttpClientModule, HttpHeaders,HttpClient } from '@angular/common/http';
import { Injectable, NgModule } from '@angular/core';
import { GoodsReceiveDto } from '../model/goodsReceive-dto';
import { UsersDto } from '../model/users-dto';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class GoodsReceiveNoteService {

  constructor( private _http:HttpClient) { }

  
  fetchGoodsNote(){
    return this._http.get<GoodsReceiveDto[]>(PathConstant.API_ENDPOINT + 'goods-receive/goods-request');
  }
  fetchAllUsers() {
        return this._http.get<UsersDto[]>(PathConstant.API_ENDPOINT + 'users');
      }
}
