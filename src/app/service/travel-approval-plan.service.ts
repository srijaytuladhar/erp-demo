import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { TravelApprovalPlanDto } from '../model/travel-approval-plan-dto';

@Injectable({
  providedIn: 'root'
})
export class TravelApprovalPlanService {

  private readonly KEY = 'travel_plans';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllTravelApprovalPlan(status?: string): Observable<TravelApprovalPlanDto[]> {
    let plans = this.localStorageService.getAll<TravelApprovalPlanDto>(this.KEY);
    if (status) {
      plans = plans.filter(p => p.status === status);
    }
    return of(plans).pipe(delay(600));
  }

  createTravelPlan(travelApprovalPlan: TravelApprovalPlanDto): Observable<any> {
    const newItem = this.localStorageService.create<TravelApprovalPlanDto>(this.KEY, travelApprovalPlan);
    return of({ message: 'Travel plan created successfully', data: newItem }).pipe(delay(500));
  }

  fetchById(id: number): Observable<TravelApprovalPlanDto> {
    const item = this.localStorageService.getById<TravelApprovalPlanDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Travel plan not found'));
  }

  updateTravelPlan(travelApprovalPlan: TravelApprovalPlanDto): Observable<any> {
    this.localStorageService.update(this.KEY, travelApprovalPlan.id, travelApprovalPlan);
    return of({ message: 'Travel plan updated successfully' }).pipe(delay(500));
  }

  fetchActiveTravelNotifications(): Observable<any[]> {
    // Mock notifications related to travel
    return of([
      { id: 1, message: 'Upcoming trip to Kathmandu in 2 days' }
    ]).pipe(delay(300));
  }

  fetchMyApprovedPlans(): Observable<TravelApprovalPlanDto[]> {
    const plans = this.localStorageService.getAll<TravelApprovalPlanDto>(this.KEY)
      .filter(p => p.status === 'APPROVED');
    return of(plans).pipe(delay(500));
  }
}
