import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { SignatureModalComponent } from '../common/signature-modal/signature-modal.component';  // Adjust path accordingly
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DialogComponent } from './dialog/dialog.component';
import { UtilService } from '../../service/util.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PathConstant } from '../../config/path-constant';
import { ServerResponse } from '../../model/server-response-dto';

@Injectable({
  providedIn: 'root'
})
export class DialogUtilService {

  constructor(
    private dialog: MatDialog, 
    private overlay: Overlay, 
    private fb: FormBuilder, 
    private util: UtilService,
    private _http: HttpClient
  ) {}

    
  accept(detail: any, featureName: string) {
    const assignMemberForm = this.fb.group({
      assignedTeamMember: [null]
    });
    this.openSignatureDialog(assignMemberForm,'assignedTeamMember', false, detail.stage, true).subscribe(res => {
      if (!res.isApprove) {
        const payload = {
          ...assignMemberForm.value,
          stage: detail.stage,
          action: 'REJECT',
          id: detail.id
        };
        this.acceptReject(payload, featureName).subscribe(
          res=> {
            this.util.toastr(res.message ? res.message : 'Rejected successfully', false);
          }, err=> {
            this.util.toastr(err.error.message, true);
          }
        )
      }
      if (res.isApprove && res.selectedSignature) {
        const payload = {
          ...assignMemberForm.value,
          stage: detail.stage,
          action: 'APPROVE',
          id: detail.id
        };
        this.acceptReject(payload, featureName).subscribe(
          res=> {
            this.util.toastr(res.message ? res.message : 'Approved successfully', false);
          }, err=> {
            this.util.toastr(err.error.message, true);
          }
        )
      }
    })
  }

  reject(detail: any, featureName: string): void {
    this.openRejectDialog(detail.id, featureName).subscribe(result => {
      if (result) {
        const payload = {
          action: 'REJECT',
          stage: detail.stage,
          id: detail.id
        };
        this.acceptReject(payload, featureName).subscribe(
          res=> {
            this.util.toastr(res.message, false);
          }, err=> {
            this.util.toastr(err.error.message, true);
          }
        )
      }
    })
  }

  openSignatureDialog(formGroup: FormGroup, controlName: string, multiple: boolean, stage: string, isApproveReject: boolean): Observable<any> {
    const dialogRef = this.dialog.open(SignatureModalComponent, {
      width: '500px',
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      data: {
        controlName: controlName,
        formGroup: formGroup,
        multiple: multiple,
        stage: stage,
        isApproveReject: isApproveReject
      }
    });

    return dialogRef.afterClosed();
  }

  
  openRejectDialog(id: number, formName: string): Observable<any> {
    const dialogRef = this.dialog.open(DialogComponent, {
      width: '500px',
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      data: {
        title: 'Reject request',
        message: `Are you sure you want to reject ${formName} request with ID: ${id}?`
      }
    });

    return dialogRef.afterClosed();
  }

  acceptReject(payload: any, feature: string){
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + sessionStorage.getItem('token'),
      'Feature': feature
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'travel-approval-plan/action', payload, {headers: headers});
  }
}
