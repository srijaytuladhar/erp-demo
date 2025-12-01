import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NotificationBadgeDto } from '../model/notification-badge-dto';
import { PathConstant } from '../config/path-constant';
import { ServerResponse } from '../model/server-response-dto';
import { UsersDto } from '../model/users-dto';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private _http:HttpClient) { }

    fetchNotificationBadge() {
      return this._http.get<NotificationBadgeDto>(PathConstant.API_ENDPOINT + 'dashboard/badge');
    }

    updateStatus(status: string) {
      return this._http.get<ServerResponse>(PathConstant.API_ENDPOINT + `users/updateOfficeStatus/${status}`);
    }
  
    fetchAllUsers() {
        return this._http.get<UsersDto[]>(PathConstant.API_ENDPOINT + 'users');
      }
  
}
