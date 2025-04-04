import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsersDto } from '../model/users-dto';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _http:HttpClient) { }


  fetchAllUsers() {
    // const headers = new HttpHeaders({
    //   'Authorization': 'Bearer ' + localStorage.getItem('token'),
    //   'Content-Type': 'application/json'
    // });
      return this._http.get<UsersDto[]>('http://localhost:8090/users');
    }
  
  createUser(user:UsersDto){
    return this._http.post<String>('http://localhost:8090/users/create-users',user,{responseType:'text' as 'json'});

  }
  updateUser(user:UsersDto):Observable<String>{
    return this._http.put<String>('http://localhost:8090/users/update-user',user)
  }
  getUserById(id:number):Observable<UsersDto>{
    return this._http.get<UsersDto>(`http://localhost:8090/users/get-user/${id}`)
  }
}
