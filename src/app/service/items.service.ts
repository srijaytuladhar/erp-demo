import { Injectable, NgModule } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {

  constructor(private _http: HttpClient) { }

  fetchAllItems() {
    return this._http.get<ItemsDto[]>('http://localhost:8090/items');
  }

  updateItem() {
    
  }
}
