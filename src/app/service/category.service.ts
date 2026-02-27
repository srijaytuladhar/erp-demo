import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CategoryDto } from '../model/category-dto';
import { PathConstant } from '../config/path-constant';
import { ServerResponse } from '../model/server-response-dto';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private _http:HttpClient) { }

  fetchAllActiveCategory(){
    return this._http.get<CategoryDto[]>(PathConstant.API_ENDPOINT+ 'category');
  }

  createCategory(categotyDto:CategoryDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'category/create' ,categotyDto)
  }
  deleteCategory(id:number){
    return this._http.delete(PathConstant.API_ENDPOINT + 'category/delete/'+id);
  }
  getCategoryById(id:number){
    return this._http.get<CategoryDto>(PathConstant.API_ENDPOINT + `category/get-category/${id}`);
  }
  updateCategory(categoryDto:CategoryDto){
    return this._http.put<ServerResponse>(PathConstant.API_ENDPOINT + 'category/update', categoryDto);
  }
}
