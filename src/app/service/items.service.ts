import { Injectable, NgModule } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  // private baseUrl='http://localhost:8090/items';

  constructor(private _http: HttpClient) { }

  fetchAllItems() {
    return this._http.get<ItemsDto[]>('http://localhost:8090/items');
  }

  updateItem() {
    
  }
  cereteItem(item: ItemsDto):Observable<ItemsDto>{
    return this._http.post<ItemsDto>('http://localhost:8090/items/creat-items',item);
  }
}
