import { Injectable } from '@angular/core';
import { NotificationBadgeDto } from '../model/notification-badge-dto';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { UsersDto } from '../model/users-dto';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private localStorageService: LocalStorageService) { }

  fetchNotificationBadge(): Observable<NotificationBadgeDto> {
    const badge = localStorage.getItem('dashboard_badge');
    return of(badge ? JSON.parse(badge) : {}).pipe(delay(300));
  }

  updateStatus(status: string): Observable<any> {
    const badgeStr = localStorage.getItem('dashboard_badge');
    if (badgeStr) {
      const badge = JSON.parse(badgeStr);
      badge.officeStatus = status;
      localStorage.setItem('dashboard_badge', JSON.stringify(badge));
    }
    return of({ message: 'Status updated successfully' }).pipe(delay(300));
  }

  fetchAllUsers(): Observable<UsersDto[]> {
    const users = this.localStorageService.getAll<UsersDto>('users');
    return of(users).pipe(delay(400));
  }
}
