import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { TravelApprovalPlanDto } from '../model/travel-approval-plan-dto';


@Injectable({
  providedIn: 'root'
})
export class TravelApprovalPlanService {

  constructor(private _http: HttpClient) { }

  fetchAllTravelApprovalPlan(status?: string) {
    let url = PathConstant.API_ENDPOINT + 'travel-approval-plan';
    if (status) {
      url += `?status=${status}`;
    }
    return this._http.get<TravelApprovalPlanDto[]>(url);
  }


  createTravelPlan(travelApprovalPlan: TravelApprovalPlanDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-approval-plan/create', travelApprovalPlan, { headers: headers });
  }

  fetchById(id: number): Observable<TravelApprovalPlanDto> {
    return this._http.get<TravelApprovalPlanDto>(PathConstant.API_ENDPOINT + `travel-approval-plan/${id}`);
  }

  updateTravelPlan(travelApprovalPlan: TravelApprovalPlanDto) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-approval-plan/edit', travelApprovalPlan, { headers: headers });
  }

  fetchActiveTravelNotifications(): Observable<any[]> {
    return this._http.get<any[]>(PathConstant.API_ENDPOINT + 'travel-approval-plan/active-travel-notifications');
  }

  fetchMyApprovedPlans(): Observable<TravelApprovalPlanDto[]> {
    return this._http.get<TravelApprovalPlanDto[]>(PathConstant.API_ENDPOINT + 'travel-approval-plan/my-approved');
  }
}
