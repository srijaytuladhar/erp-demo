import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './config/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), {
    provide: HTTP_INTERCEPTORS,  // Register the interceptor
    useClass: AuthInterceptor,   // Use the AuthInterceptor class
    multi: true  // This ensures multiple interceptors can be added
  }]
};
