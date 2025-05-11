import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthDto } from '../model/auth-dto';
import { PathConstant } from '../config/path-constant';
import { ServerResponse } from '../model/server-response-dto';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private _http: HttpClient) {}

  login(username, password) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      username: username,
      password: password,
    });
    return this._http.get<AuthDto>(PathConstant.API_ENDPOINT + 'login', {
      headers: headers,
    });
  }

  forgetPassword(username) {
    let req = {
      email: username,
    };
    return this._http.post<ServerResponse>(
      PathConstant.API_ENDPOINT + 'public/reset-password',
      req
    );
  }

  verifyOtp(username, otp) {
    let req = {
      email: username,
      otp: otp
    };
    return this._http.post<ServerResponse>(
      PathConstant.API_ENDPOINT + 'public/verifyOtp',
      req
    );
  }
}
