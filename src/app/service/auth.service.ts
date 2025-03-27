import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthDto } from '../model/auth-dto';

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
      return this._http.get<AuthDto>('http://localhost:8090/login', { headers: headers});
    }
  
}
