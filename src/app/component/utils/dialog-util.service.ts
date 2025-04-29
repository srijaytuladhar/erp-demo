import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Overlay } from '@angular/cdk/overlay';
import { SignatureModalComponent } from '../common/signature-modal/signature-modal.component';  // Adjust path accordingly
import { Observable } from 'rxjs';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class DialogUtilService {

  constructor(private dialog: MatDialog, private overlay: Overlay) {}

  openSignatureDialog(formGroup: FormGroup, controlName: string, multiple: boolean): Observable<any> {
    const dialogRef = this.dialog.open(SignatureModalComponent, {
      width: '500px',
      scrollStrategy: this.overlay.scrollStrategies.noop(),
      data: {
        controlName: controlName,
        formGroup: formGroup,
        multiple: multiple
      }
    });

    return dialogRef.afterClosed();
  }
}
