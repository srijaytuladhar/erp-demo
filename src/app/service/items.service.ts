import { Injectable, NgModule } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  private baseUrl='http://localhost:8090/items';

  constructor(private _http: HttpClient) { }

  fetchAllItems() {
    return this._http.get<ItemsDto[]>('http://localhost:8090/items');
  }

 
  createItem(item: ItemsDto){
    return this._http.post<String>('http://localhost:8090/items/creat-items',item);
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
