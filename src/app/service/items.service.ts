import { Injectable, NgModule } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { HttpClient, HttpClientModule, HttpHeaders } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';


@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  private baseUrl='http://localhost:8090/items';

  constructor(private _http: HttpClient) { }

  fetchAllItems() {
    
  let headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + sessionStorage.getItem('token')
  });

    return this._http.get<ItemsDto[]>('http://localhost:8090/items', { headers: headers});
  }

 
  createItem(item: ItemsDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.post<ServerResponse>('http://localhost:8090/items/creat-items',item, {headers: headers});
  }

  // editIteam(id:number){
  //   return this._http.patch<String>('http://localhost:8090/items/edit-item',id)
  // }

  updateItem(item:ItemsDto):Observable<String>{
    return this._http.put<String>('http://localhost:8090/items/update-item',item)

  }
  getItemById(id: number): Observable<ItemsDto> {
    return this._http.get<ItemsDto>(`http://localhost:8090/items/get-item/${id}`);
  }
}
