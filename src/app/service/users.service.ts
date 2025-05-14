import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsersDto } from '../model/users-dto';
import { Observable } from 'rxjs';
import { PathConstant } from '../config/path-constant';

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
      return this._http.get<UsersDto[]>(PathConstant.API_ENDPOINT + 'users');
    }
  
  createUser(user:UsersDto){
    return this._http.post<String>(PathConstant.API_ENDPOINT + 'users/create-users',user,{responseType:'text' as 'json'});

  }
  updateUser(user:UsersDto):Observable<String>{
    return this._http.put<String>(PathConstant.API_ENDPOINT + 'users/update-user',user)
  }

  deleteUser(id: number) {
    return this._http.delete(PathConstant.API_ENDPOINT + 'users/delete-user/' + id);
  }

  getUserById(id:number):Observable<UsersDto>{
    return this._http.get<UsersDto>(PathConstant.API_ENDPOINT + `users/get-user/${id}`)
  }
}
