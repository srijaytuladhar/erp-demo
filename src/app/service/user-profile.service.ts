import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PathConstant } from '../config/path-constant';
import { userProfileDto } from '../model/userProfile-dto';
import { Observable } from 'rxjs';
import { PasswordResetDto } from '../model/passwordReset-dto';
import { UserProfilePageDto } from '../model/user-profile-page-dto';
import { ServerResponse } from '../model/server-response-dto';
import { AssetHandoverDto } from '../model/asset-handover';

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  constructor(private _http: HttpClient) { }


  fetchProfile() {
    return this._http.get<userProfileDto[]>(PathConstant.API_ENDPOINT + "user-profile");
  }


  createUserProfile(data: FormData, profileType: string): Observable<any> {
    let headers = new HttpHeaders({
      'profileType': profileType,
    });
    return this._http.post(PathConstant.API_ENDPOINT + 'user-profile/update', data, { responseType: 'text', headers: headers });
  }

  //  updatePassword(data:any):Observable<any>{
  //   return this._http.post(PathConstant.API_ENDPOINT+'user-profile/password-reset',
  //     data,
  // {
  //   headers: {
  //      'Content-Type': 'application/json',
  //        'Accept': 'application/json'
  //     }
  //   }
  //   );
  //  }

  updatePassword(data: PasswordResetDto): Observable<any> {
    const token = localStorage.getItem('token');
    return this._http.post<string>(PathConstant.API_ENDPOINT + 'user-profile/password-reset', data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
  getUserProfileById(id: number): Observable<userProfileDto> {
    return this._http.get<userProfileDto>(PathConstant.API_ENDPOINT + `/get-userProfile/${id}`)
  }

  fetchProfilePage(): Observable<UserProfilePageDto> {
    return this._http.get<UserProfilePageDto>(PathConstant.API_ENDPOINT + `user-profile/fetchProfile`)
  }


  // vendor profile
  createVendorProfile(data: FormData) {
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'vendor-profile/create', data);
  }
  fetchVendorProfile() {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `vendor-profile`);
  }

  fetchVendorProfileById(id: number) {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `vendor-profile/${id}`);
  }

  updateVendorProfile(id: number, payload: any) {
    const token = localStorage.getItem('token');
    return this._http.post<string>(PathConstant.API_ENDPOINT + `vendor-profile/edit/${id}`, payload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }

  // depreciation scheduling
  createDepreciationScheduling(data: FormData) {
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'depreciation-scheduling/create', data);
  }
  fetchDepreciationScheduling() {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `depreciation-scheduling`);
  }

  fetchDepreciationSchedulingById(id: number) {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `depreciation-scheduling/${id}`);
  }

  //asset-handover-register
  createAssetHandoverRegister(data: AssetHandoverDto) {
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'asset-handover/create', data);
  }
  fetchAssetHandoverRegister() {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `asset-handover`);
  }

  fetchAssetHandoverRegisterById(id: number) {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `asset-handover/${id}`);
  }

  //fixed-asset-register
  createFixedAssetRegister(data: FormData) {
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'fixed-asset/create', data);
  }
  fetchFixedAssetRegister() {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `fixed-asset`);
  }

  fetchFixedAssetRegisterById(id: number) {
    return this._http.get<any>(PathConstant.API_ENDPOINT + `fixed-asset/${id}`);
  }

  updateFixedAssetRegister(id: number, data: any) {
    return this._http.post<any>(PathConstant.API_ENDPOINT + `fixed-asset/update/${id}`, data);
  }

  deleteFixedAssetRegister(id: number) {
    return this._http.post<any>(PathConstant.API_ENDPOINT + `fixed-asset/delete/${id}`, {});
  }

}


