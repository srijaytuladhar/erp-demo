import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root'
})
export class BroadcastService {

    private readonly KEY = 'broadcasts';

    constructor(private localStorageService: LocalStorageService) { }

    getActiveMessages(): Observable<any[]> {
        const messages = this.localStorageService.getAll<any>(this.KEY).filter(m => m.active);
        return of(messages).pipe(delay(300));
    }

    getAllMessages(): Observable<any[]> {
        const messages = this.localStorageService.getAll(this.KEY);
        return of(messages).pipe(delay(400));
    }

    createMessage(payload: { message: string, durationDays: number }): Observable<any> {
        const newItem = this.localStorageService.create(this.KEY, { ...payload, active: true });
        return of(newItem).pipe(delay(500));
    }

    deleteMessage(id: number): Observable<any> {
        this.localStorageService.delete(this.KEY, id);
        return of({ message: 'Deleted' }).pipe(delay(400));
    }
}
