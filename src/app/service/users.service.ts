import { Injectable } from '@angular/core';
import { UsersDto } from '../model/users-dto';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { MOCK_ROLES } from './mock-data';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  private readonly KEY = 'users';

  constructor(private localStorageService: LocalStorageService) { }

  fetchDropdown(): Observable<any[]> {
    const users = this.localStorageService.getAll<UsersDto>(this.KEY);
    return of(users.map(u => ({ id: u.userid, name: u.fullName }))).pipe(delay(300));
  }

  fetchFixedAssetLocationDropdown(): Observable<any[]> {
    return of([
      { id: 1, name: 'Main Office' },
      { id: 2, name: 'Warehouse A' },
      { id: 3, name: 'Factory Yard' }
    ]).pipe(delay(300));
  }

  fetchAllUsers(status?: string): Observable<UsersDto[]> {
    let users = this.localStorageService.getAll<UsersDto>(this.KEY);
    if (status) {
      let mappedStatus = status;
      if (status === 'ACTIVE') mappedStatus = 'APPROVED';
      else if (status === 'DEACTIVE') mappedStatus = 'DELETED';
      users = users.filter(u => u.status === mappedStatus);
    }
    return of(users).pipe(delay(500));
  }

  createUser(user: UsersDto): Observable<any> {
    const newUser = this.localStorageService.create<UsersDto>(this.KEY, { ...user, status: 'APPROVED' });
    return of({ message: 'User created successfully', data: newUser }).pipe(delay(500));
  }

  updateUser(user: UsersDto): Observable<any> {
    const updatedUser = this.localStorageService.update<UsersDto>(this.KEY, user.userid!, user);
    return of('User updated successfully').pipe(delay(500));
  }

  deleteUser(id: number): Observable<any> {
    this.localStorageService.delete(this.KEY, id);
    return of({ message: 'User deleted successfully' }).pipe(delay(500));
  }

  getUserById(id: number): Observable<UsersDto> {
    const user = this.localStorageService.getById<UsersDto>(this.KEY, id);
    if (user) return of(user).pipe(delay(300));
    return throwError(() => new Error('User not found'));
  }

  getRoles(): Observable<string[]> {
    return of(MOCK_ROLES).pipe(delay(300));
  }

  activeUser(id: string | number): Observable<any> {
    this.localStorageService.update(this.KEY, id, { status: 'APPROVED' });
    return of({ message: 'User activated' }).pipe(delay(500));
  }
}
