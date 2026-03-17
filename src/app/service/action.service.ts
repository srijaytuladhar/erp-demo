import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class ActionService {

  constructor(private localStorageService: LocalStorageService) { } 

  acceptReject(payload: any, feature: string): Observable<any> {
    // Map feature names to localStorage keys if needed for specific logic
    const featureMap: any = {
      'store-requisition': 'store_requisitions',
      'product-order': 'product_orders',
      'travel-approval-plan': 'travel_plans',
      'event-report': 'event_reports',
      'local-transport-fare-claim': 'local_transport_claims',
      'program-procurement-advance-request': 'procurement_requests',
      'travel-expense-report': 'travel_expenses'
    };

    const key = featureMap[feature];
    if (key && payload.id) {
        // Update status based on payload action
        const status = payload.action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
        this.localStorageService.update(key, payload.id, { status, ...payload });
    }

    return of({ message: 'Action processed successfully' }).pipe(delay(500));
  }
}
