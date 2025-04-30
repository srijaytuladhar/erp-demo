import { HttpClientModule, HttpHeaders,HttpClient } from '@angular/common/http';
import { Injectable, NgModule } from '@angular/core';
import { PathConstant } from '../config/path-constant';
import { Observable } from 'rxjs';
import { GoodsReciveNoteDto } from '../model/goodsReceive-dto';

@Injectable({
  providedIn: 'root'
})
export class GoodsReceiveNoteService {  

  constructor( private _http:HttpClient) { }

  
   fetchProductOrderList():Observable<GoodsReciveNoteDto[]>{
      return this._http.get<GoodsReciveNoteDto[]>(PathConstant.API_ENDPOINT+'goods-receive')
    }
  fetchById(id:number):Observable<GoodsReciveNoteDto>{
      return this._http.get<GoodsReciveNoteDto>(PathConstant.API_ENDPOINT+`goods-receive/${id}`)
    }
}
