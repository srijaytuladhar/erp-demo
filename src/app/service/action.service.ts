import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';


@Injectable({
  providedIn: 'root'
})
export class ActionService {

  constructor(private _http: HttpClient) { } 
  acceptReject(payload: any, feature: string){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token'),
      'Feature': feature
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-approval-plan/action',payload, {headers: headers});
  }
}
