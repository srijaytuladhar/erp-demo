import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';
import { TravelApprovalPlanDto } from '../model/travel-approval-plan-dto';
import { PaymentAutomationDto } from '../model/payment-automation-dto';


@Injectable({
  providedIn: 'root'
})
export class PaymentAutomationService {

  constructor(private _http: HttpClient) { }

  fetchAllPayments() {
    return this._http.get<PaymentAutomationDto[]>(PathConstant.API_ENDPOINT + 'payment-automation');
  }

  verifyPayment(id: number){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'payment-automation/verify/' + id, {headers: headers});
  }

  confirmPayment(id: number, payload: PaymentAutomationDto){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token')
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'payment-automation/check/' + id, payload, {headers: headers});
  }
}
