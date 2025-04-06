import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthDto } from '../model/auth-dto';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _http: HttpClient) { }

  login(username, password) {
    
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'username': username,
      'password': password
    });
      return this._http.get<AuthDto>(PathConstant.API_ENDPOINT + 'login', { headers: headers});
    }
  
}
