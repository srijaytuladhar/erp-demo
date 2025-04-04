import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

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

  constructor() { }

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
      panelClass: ['custom-snackbar']  
    });
  }
}
