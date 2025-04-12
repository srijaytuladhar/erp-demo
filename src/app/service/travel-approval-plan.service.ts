import { Injectable } from '@angular/core';
import { ItemsDto } from '../model/item-dto';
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

  fetchAllTravelApprovalPlan() {
    return this._http.get<TravelApprovalPlanDto[]>(PathConstant.API_ENDPOINT + 'travel-approval-plan');
  }

 
  createTravelPlan(travelApprovalPlan: TravelApprovalPlanDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-approval-plan/create',travelApprovalPlan, {headers: headers});
  }

  updateItem(item:ItemsDto):Observable<String>{
    return this._http.put<String>(PathConstant.API_ENDPOINT + 'items/update-item',item)
  }

  getItemById(id: number): Observable<ItemsDto> {
    return this._http.get<ItemsDto>(PathConstant.API_ENDPOINT + `items/get-item/${id}`);
  }
}
