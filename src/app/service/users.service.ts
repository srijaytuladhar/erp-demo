import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsersDto } from '../model/users-dto';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _http:HttpClient) { }

  
  createUser(user:UsersDto){
    return this._http.post<String>('http://localhost:8090/users/crete-user',user)

  }
}
