import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LocalStorageService } from './local-storage.service';
import { DocusignDto } from '../model/docusign-dto';

@Injectable({
  providedIn: 'root'
})
export class DocusignService {

  private readonly KEY = 'docusign';

  constructor(private localStorageService: LocalStorageService) { }

  fetchAllDocusign(): Observable<DocusignDto[]> {
    const data = this.localStorageService.getAll<DocusignDto>(this.KEY);
    return of(data).pipe(delay(600));
  }

  sendDocument(formData: any): Observable<any> {
    // Mock upload
    return of({ message: 'Document uploaded to Docusign' }).pipe(delay(500));
  }

  getDocusignById(id: number): Observable<DocusignDto> {
    const item = this.localStorageService.getById<DocusignDto>(this.KEY, id);
    if (item) return of(item).pipe(delay(400));
    return throwError(() => new Error('Document not found'));
  }

  submitDocument(formData: any): Observable<any> {
    return of({ message: 'Document submitted' }).pipe(delay(500));
  }

  deleteDocusign(id: number): Observable<any> {
    this.localStorageService.delete(this.KEY, id);
    return of({ message: 'Document removed' }).pipe(delay(400));
  }
}
