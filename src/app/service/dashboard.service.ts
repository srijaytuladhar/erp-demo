import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NotificationBadgeDto } from '../model/notification-badge-dto';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private _http:HttpClient) { }

    fetchNotificationBadge() {
      return this._http.get<NotificationBadgeDto>(PathConstant.API_ENDPOINT + 'dashboard/badge');
    }
  
}
