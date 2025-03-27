import { HttpInterceptorFn } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Clone the request to add the new header
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${this.getAuthToken()}`,  // You can replace this with your token fetching logic
        // 'Custom-Header': 'YourHeaderValue',  // Example of adding another custom header
      }
    });

    // Pass the cloned request to the next handler
    return next.handle(clonedRequest);
  }

  // Get auth token (you can fetch from localStorage, sessionStorage, or another service)
  private getAuthToken(): string {
    return sessionStorage.getItem('token') || ''; // Assuming you store the token in localStorage
  }
}