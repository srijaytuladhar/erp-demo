import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { LocalTransportFareClaimDto } from '../model/local-transport-fare-claim-dto';


@Injectable({
  providedIn: 'root'
})
export class LocalTransportFareClaimService {

  constructor(private _http: HttpClient) { }

  fetchAllLocalTransportFareClaim(status?: string) {
    let url = PathConstant.API_ENDPOINT + 'local-transport-fare-claim';
    if (status) {
      url += `?status=${status}`;
    }
    return this._http.get<LocalTransportFareClaimDto[]>(url);
  }


  createLocalTransportFareClaim(localTransportFareClaim: LocalTransportFareClaimDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'local-transport-fare-claim/create', localTransportFareClaim, { headers: headers });
  }

  fetchById(id: number): Observable<LocalTransportFareClaimDto> {
    return this._http.get<LocalTransportFareClaimDto>(PathConstant.API_ENDPOINT + `local-transport-fare-claim/${id}`);
  }

  update(payload: any) {
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'local-transport-fare-claim/edit', payload);
  }
}
