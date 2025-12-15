import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ServerResponse } from '../model/server-response-dto';
import { PathConstant } from '../config/path-constant';

@Injectable({
  providedIn: 'root'
})
export class UtilService {
  showLoder() {
    throw new Error('Method not implemented.');
  }
  hideLoder() {
    throw new Error('Method not implemented.');
  }
  hideLoader() {
    throw new Error('Method not implemented.');
  }
  getUsers: any;

  constructor(private _http: HttpClient) { }

  private _snackBar = inject(MatSnackBar);

  toastr(message: string, isError: boolean) {
    if (isError) {
      message = "⚠️ " + message;
    } else {
      message = "✅ " + message;
    }
    this._snackBar.open(message, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['custom-snackbar'],
      duration: 2000
    });
  }

  updateAssignee(id: any, assigneeId: any, feature: any){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'feature':feature,
      'assigneeId':assigneeId,
      'id':id,
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'action/updateAssignee', null, {headers: headers});
  }
}
