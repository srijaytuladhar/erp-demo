import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { ProgramProcurementAdvanceRequestDto } from '../model/program-procurement-advance-request-dto';


@Injectable({
  providedIn: 'root'
})
export class ProgramProcurementAdvanceRequestService {

  constructor(private _http: HttpClient) { }

  fetchAllProgramProcurementAdvanceRequest() {
    return this._http.get<ProgramProcurementAdvanceRequestDto[]>(PathConstant.API_ENDPOINT + 'program-procurement-advance-request');
  }


  createProgramProcurementAdvanceRequest(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'program-procurement-advance-request/create',programProcurementAdvanceRequest, {headers: headers});
  }

  fetchById(id: number): Observable<ProgramProcurementAdvanceRequestDto> {
    return this._http.get<ProgramProcurementAdvanceRequestDto>(PathConstant.API_ENDPOINT + `program-procurement-advance-request/${id}`);
  }

  updateProgramProcurementAdvanceRequest(programProcurementAdvanceRequest: ProgramProcurementAdvanceRequestDto){
  let headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + localStorage.getItem('token')
  });
  return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'program-procurement-advance-request/edit',programProcurementAdvanceRequest, {headers: headers});
}
}
