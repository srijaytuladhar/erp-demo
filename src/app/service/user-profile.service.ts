import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { userProfileDto } from '../model/userProfile-dto';
import { PasswordResetDto } from '../model/passwordReset-dto';
import { UserProfilePageDto } from '../model/user-profile-page-dto';
import { AssetHandoverDto } from '../model/asset-handover';

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  constructor(private localStorageService: LocalStorageService) { }

  fetchProfile(): Observable<userProfileDto[]> {
    const profile = localStorage.getItem('user_profile');
    return of(profile ? [JSON.parse(profile)] : []).pipe(delay(500));
  }

  createUserProfile(data: any, profileType: string): Observable<any> {
    // Mock profile update
    const profile = localStorage.getItem('user_profile');
    if (profile) {
      const p = JSON.parse(profile);
      // In a real app, we'd process FormData. Here we just mock response.
      localStorage.setItem('user_profile', JSON.stringify({ ...p, profileType }));
    }
    return of('Profile updated successfully').pipe(delay(500));
  }

  updatePassword(data: PasswordResetDto): Observable<any> {
    return of('Password reset successfully').pipe(delay(500));
  }

  getUserProfileById(id: number): Observable<userProfileDto> {
    const profile = localStorage.getItem('user_profile');
    return of(profile ? JSON.parse(profile) : {}).pipe(delay(400));
  }

  fetchProfilePage(): Observable<UserProfilePageDto> {
    // Mock profile page data
    return of({
      user: JSON.parse(localStorage.getItem('user_profile') || '{}'),
      notifications: JSON.parse(localStorage.getItem('dashboard_badge') || '{}')
    } as any).pipe(delay(500));
  }

  // vendor profile
  createVendorProfile(data: any) {
    return of({ message: 'Vendor profile created' }).pipe(delay(500));
  }
  fetchVendorProfile() {
    return of([]).pipe(delay(500));
  }
  fetchVendorProfileById(id: number) {
    return of({}).pipe(delay(400));
  }
  updateVendorProfile(id: number, payload: any) {
    return of('Vendor profile updated').pipe(delay(500));
  }

  // depreciation scheduling
  createDepreciationScheduling(data: any) {
    return of({ message: 'Scheduling created' }).pipe(delay(500));
  }
  fetchDepreciationScheduling() {
    return of([]).pipe(delay(500));
  }
  fetchDepreciationSchedulingById(id: number) {
    return of({}).pipe(delay(400));
  }

  //asset-handover-register
  createAssetHandoverRegister(data: AssetHandoverDto) {
    this.localStorageService.create('asset_handovers', data);
    return of({ message: 'Handover registered' }).pipe(delay(500));
  }
  fetchAssetHandoverRegister() {
    return of(this.localStorageService.getAll('asset_handovers')).pipe(delay(500));
  }
  fetchAssetHandoverRegisterById(id: number) {
    return of(this.localStorageService.getById('asset_handovers', id)).pipe(delay(400));
  }

  //fixed-asset-register
  createFixedAssetRegister(data: any) {
    this.localStorageService.create('fixed_assets', data);
    return of({ message: 'Asset registered' }).pipe(delay(500));
  }
  fetchFixedAssetRegister() {
    return of(this.localStorageService.getAll('fixed_assets')).pipe(delay(500));
  }
  fetchFixedAssetRegisterById(id: number) {
    return of(this.localStorageService.getById('fixed_assets', id)).pipe(delay(400));
  }
  updateFixedAssetRegister(id: number, data: any) {
    this.localStorageService.update('fixed_assets', id, data);
    return of({ message: 'Asset updated' }).pipe(delay(500));
  }
  deleteFixedAssetRegister(id: number) {
    this.localStorageService.delete('fixed_assets', id);
    return of({ message: 'Asset deleted' }).pipe(delay(500));
  }
}


