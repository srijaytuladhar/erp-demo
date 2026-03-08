import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { TravelExpenseDto } from '../model/travel-expense-report-dto';


@Injectable({
  providedIn: 'root'
})
export class TravelExpenseReportService {

  constructor(private _http: HttpClient) { }

  fetchAllTravelExpense(status?: string) {
    let url = PathConstant.API_ENDPOINT + 'travel-expense';
    if (status) {
      url += `?status=${status}`;
    }
    return this._http.get<TravelExpenseDto[]>(url);
  }


  createTravelExpense(travelExpense: TravelExpenseDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-expense/create', travelExpense, { headers: headers });
  }

  fetchById(id: number): Observable<TravelExpenseDto> {
    return this._http.get<TravelExpenseDto>(PathConstant.API_ENDPOINT + `travel-expense/${id}`);
  }

  updateTravelExpense(travelExpense: TravelExpenseDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-expense/edit', travelExpense, { headers: headers });
  }
}
