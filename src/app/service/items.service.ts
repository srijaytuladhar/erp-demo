import { Injectable, NgModule } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';


@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  constructor(private _http: HttpClient) { }

  fetchAllItems() {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });

    return this._http.get<ItemsDto[]>(PathConstant.API_ENDPOINT + 'items', { headers: headers });
  }
  s

  createItem(item: ItemsDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'items/creat-items', item, { headers: headers });
  }

  // editIteam(id:number){
  //   return this._http.patch<String>('http://localhost:8090/items/edit-item',idl)
  // }

  updateItem(item: ItemsDto): Observable<String> {
    return this._http.put<String>(PathConstant.API_ENDPOINT + 'items/update-item', item)

  }
  getItemById(id: number): Observable<ItemsDto> {
    return this._http.get<ItemsDto>(PathConstant.API_ENDPOINT + `items/get-item/${id}`);
  }
}
