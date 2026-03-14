import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UsersDto } from '../model/users-dto';
import { Observable } from 'rxjs';
import { PathConstant } from '../config/path-constant';
import { ServerResponse } from '../model/server-response-dto';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  constructor(private _http:HttpClient) { }


  fetchDropdown() {
    return this._http.get<any[]>(PathConstant.API_ENDPOINT + 'dropdown/fetch');
  }

  fetchFixedAssetLocationDropdown() {
    return this._http.get<any[]>(PathConstant.API_ENDPOINT + 'dropdown/asset-location');
  }

  fetchAllUsers(status?: string) {
    let url = PathConstant.API_ENDPOINT + 'users';
    if (status) {
      let mappedStatus = status;

      if (status === 'ACTIVE') {
        mappedStatus = 'APPROVED';
      } else if (status === 'DEACTIVE') {
        mappedStatus = 'DELETED';
      }

      url += `?status=${mappedStatus}`;
    }
    return this._http.get<UsersDto[]>(url);
  }

  createUser(user:UsersDto){
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'users/create-users',user);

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
  getRoles(): Observable<string[]> {
  return this._http.get<string[]>(PathConstant.API_ENDPOINT + 'users/create-users/roles');
}

  activeUser(id: string | number) {
    const url = `${PathConstant.API_ENDPOINT}users/active-user/${id}`;
    return this._http.put(url, {});
  }
}
