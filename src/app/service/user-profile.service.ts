import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PathConstant } from '../config/path-constant';
import { userProfileDto } from '../model/userProfile-dto';
import { Observable } from 'rxjs';
import { PasswordResetDto } from '../model/passwordReset-dto';

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  constructor(private _http:HttpClient) { }


  fetchProfile(){
    return this._http.get<userProfileDto[]>(PathConstant.API_ENDPOINT+"user-profile");
  }

  createUserProfile(data:FormData):Observable<any>{
    return this._http.post(PathConstant.API_ENDPOINT+'user-profile/upload',data,{responseType:'text'});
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

   updatePassword(data: PasswordResetDto):Observable<any> {
    const token = localStorage.getItem('token');
    return this._http.post<string>(PathConstant.API_ENDPOINT + 'user-profile/password-reset' , data,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }
  getUserProfileById(id:number):Observable<userProfileDto>{
    return this._http.get<userProfileDto>(PathConstant.API_ENDPOINT + `/get-userProfile/${id}`)
  }
  
}
