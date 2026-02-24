import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { PathConstant } from '../config/path-constant';

@Injectable()
export class BroadcastService {

    constructor(private _http: HttpClient) { }

    getActiveMessages() {
        return this._http.get<any[]>(PathConstant.API_ENDPOINT + 'api/broadcast/active');
    }

    getAllMessages() {
        return this._http.get<any[]>(PathConstant.API_ENDPOINT + 'api/broadcast');
    }

    createMessage(payload: { message: string, durationDays: number }) {
        return this._http.post<any>(PathConstant.API_ENDPOINT + 'api/broadcast', payload);
    }

    deleteMessage(id: number) {
        return this._http.delete<any>(PathConstant.API_ENDPOINT + 'api/broadcast/' + id);
    }
}
