import { Injectable } from '@angular/core';
import { AuthDto } from '../model/auth-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private localStorageService: LocalStorageService) {}

  login(username, password): Observable<AuthDto> {
    const users = this.localStorageService.getAll<any>('users');
    const user = users.find(u => u.username === username);

    // Simple demo auth: password is 'password123' for everyone if not specified
    if (user && (password === 'password123' || password === 'admin')) {
      const authData: AuthDto = {
        token: 'mock-jwt-token-' + Math.random().toString(36).substring(7),
        username: user.username,
        role: user.role,
        userId: user.userid,
        department: user.department || 'IT',
        profileImage: user.profileImage || '',
        signatureImage: user.signatureImage || '',
        officeStatus: user.officeStatus || 'AVAILABLE',
        canApproveStoreRequisition: user.canApproveStoreRequisition || false
      };
      localStorage.setItem('currentUser', JSON.stringify(authData));
      return of(authData).pipe(delay(800));
    } else {
      return throwError(() => new Error('Invalid username or password')).pipe(delay(800));
    }
  }

  forgetPassword(username) {
    return of({ message: 'Password reset link sent to ' + username }).pipe(delay(1000));
  }

  changePassword(username, otp, confirmPassword, newPassword) {
    return of({ message: 'Password changed successfully' }).pipe(delay(1000));
  }

  verifyOtp(username, otp) {
    return of({ message: 'OTP verified' }).pipe(delay(800));
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): AuthDto | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }
}
