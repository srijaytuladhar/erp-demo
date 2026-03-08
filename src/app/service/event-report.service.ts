import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { EventReportDto } from '../model/event-report-dto';


@Injectable({
  providedIn: 'root'
})
export class EventReportService {

  constructor(private _http: HttpClient) { }

  fetchAllEventReport(status?: string) {
    let url = PathConstant.API_ENDPOINT + 'event-report';
    if (status) {
      url += `?status=${status}`;
    }
    return this._http.get<EventReportDto[]>(url);
  }


  createEventReport(travelApprovalPlan: EventReportDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'event-report/create', travelApprovalPlan, { headers: headers });
  }

  fetchById(id: number): Observable<EventReportDto> {
    return this._http.get<EventReportDto>(PathConstant.API_ENDPOINT + `event-report/${id}`);
  }

  updateEventReport(report: EventReportDto) {
    let id = report.id;
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + `event-report/edit/${id}`, report);
  }
}
