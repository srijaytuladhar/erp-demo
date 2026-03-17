import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class UtilService {
  showLoder() { }
  hideLoder() { }
  hideLoader() { }
  getUsers: any;

  constructor(private localStorageService: LocalStorageService) { }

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

  updateAssignee(id: any, assigneeId: any, feature: any): Observable<any> {
    // Map features to localStorage keys
    const featureMap: any = {
      'store-requisition': 'store_requisitions',
      'product-order': 'product_orders',
      'travel-approval-plan': 'travel_plans'
    };

    const key = featureMap[feature];
    if (key) {
      this.localStorageService.update(key, id, { assignedTeamMember: assigneeId });
    }

    return of({ message: 'Assignee updated successfully' }).pipe(delay(500));
  }
}
