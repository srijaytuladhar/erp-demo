import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { SignatureModalComponent } from '../common/signature-modal/signature-modal.component';  // Adjust path accordingly
import { Observable } from 'rxjs';
import { FormBuilder, FormGroup } from '@angular/forms';
import { UtilService } from '../../service/util.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { PathConstant } from '../../config/path-constant';
import { ServerResponse } from '../../model/server-response-dto';
import { DialogComponent } from './dialog/dialog.component';

@Injectable({
  providedIn: 'root'
})
export class DialogUtilService {

  constructor(
    private dialog: MatDialog,
    private overlay: Overlay,
    private fb: FormBuilder,
    private util: UtilService,
    private _http: HttpClient,
  ) { }


  accept(detail: any, featureName: string, options?: { requireAcknowledgement?: boolean }): Observable<boolean> {
    const assignMemberForm = this.fb.group({
      assignedTeamMember: [null]
    });
    let department = null;
    if (detail.department) {
      department = detail.department;
    }
    return new Observable<boolean>((observer) => {
      this.openSignatureDialogWithDepartment(assignMemberForm, 'assignedTeamMember', false, detail.stage, true, null, department, options).subscribe(res => {
        if (!res.isApprove) {
          const payload = {
            ...assignMemberForm.value,
            remarks: res.remarks,
            stage: detail.stage,
            action: 'REJECT',
            id: detail.id
          };
          this.acceptReject(payload, featureName).subscribe(
            res => {
              this.util.toastr(res.message ? res.message : 'Rejected successfully', false);
              observer.next(true); // return false for reject
              observer.complete();
            }, err => {
              this.util.toastr(err.error.message, true);
              observer.error(err);
            }
          )
        }
        if (res.isApprove && res.selectedSignature) {
          const payload: any = {
            ...assignMemberForm.value,
            stage: detail.stage,
            action: 'APPROVE',
            id: detail.id
          };
          // Include acknowledgement declaration when required
          if (options?.requireAcknowledgement && res.acknowledge) {
            payload.declaration = 'I hereby acknowledge that I have received the above-mentioned assets. I understand that this asset belongs to Sambhav (Possible) and will be used for official purposes only.';
          }
          this.acceptReject(payload, featureName).subscribe(
            res => {
              this.util.toastr(res.message ? res.message : 'Approved successfully', false);
              observer.next(true); // return false for reject
              observer.complete();
            }, err => {
              this.util.toastr(err.error.message, true);
              observer.error(err);
            }
          )
        }
      });
    });
  }

  openSignatureDialogWithDepartment(formGroup: FormGroup, controlName: string, multiple: boolean, stage: string, isApproveReject: boolean, hideAssignStep: boolean = false, department: string[], options?: { requireAcknowledgement?: boolean }): Observable<any> {
    const dialogRef = this.dialog.open(SignatureModalComponent, {
      width: '500px',
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      data: {
        controlName: controlName,
        formGroup: formGroup,
        multiple: multiple,
        stage: stage,
        isApproveReject: isApproveReject,
        hideAssignStep: hideAssignStep,
        department: department,
        requireAcknowledgement: options?.requireAcknowledgement || false
      }
    });

    return dialogRef.afterClosed();
  }

  openSignatureDialog(formGroup: FormGroup, controlName: string, multiple: boolean, stage: string, isApproveReject: boolean, hideAssignStep: boolean = false): Observable<any> {
    const dialogRef = this.dialog.open(SignatureModalComponent, {
      width: '500px',
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      data: {
        controlName: controlName,
        formGroup: formGroup,
        multiple: multiple,
        stage: stage,
        isApproveReject: isApproveReject,
        hideAssignStep: hideAssignStep
      }
    });

    return dialogRef.afterClosed();
  }

  openDeleteDialog(id: number, featureName: string): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      const dialogRef = this.dialog.open(DialogComponent, {
        data: {
          title: 'Confirm',
          message: 'Do you want to delete this request?'
        }
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result === true) {
          const payload = {
            action: 'DELETE',
            id: id
          };
          this.acceptReject(payload, featureName).subscribe(
            res => {
              this.util.toastr("Request deleted successfully", false);
              observer.next(true);
              observer.complete();
            },
            err => {
              this.util.toastr("Error", true);
              observer.error(err);
            }
          );
        }
      });
    })
  }

  acceptReject(payload: any, feature: string) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + localStorage.getItem('token'),
      'Feature': feature
    });
    return this._http.post<ServerResponse>(PathConstant.API_ENDPOINT + 'action/initiate', payload, { headers: headers });
  }
}
