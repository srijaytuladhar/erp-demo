import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { LocalTransportFareClaimDto } from '../model/local-transport-fare-claim-dto';

@Injectable({
  providedIn: 'root'
})
export class LocalTransportFareClaimService {

  private readonly KEY = 'local_transport_claims';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllLocalTransportFareClaim(status?: string): Observable<LocalTransportFareClaimDto[]> {
    let claims = this.localStorageService.getAll<LocalTransportFareClaimDto>(this.KEY);
    if (status) {
      claims = claims.filter(c => c.status === status);
    }
    return of(claims).pipe(delay(600));
  }

  createLocalTransportFareClaim(localTransportFareClaim: LocalTransportFareClaimDto): Observable<any> {
    const newItem = this.localStorageService.create<LocalTransportFareClaimDto>(this.KEY, localTransportFareClaim);
    return of({ message: 'Claim created successfully', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<LocalTransportFareClaimDto> {
    const item = this.localStorageService.getById<LocalTransportFareClaimDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Claim not found'));
  }

  update(payload: any): Observable<any> {
    this.localStorageService.update(this.KEY, payload.id, payload);
    return of({ message: 'Claim updated successfully' }).pipe(delay(500));
  }
}
