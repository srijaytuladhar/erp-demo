import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './config/auth.interceptor';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';
import { APP_INITIALIZER, ErrorHandler } from '@angular/core';
import { appInitializer } from './app-init';
import { LocalStorageService } from './service/local-storage.service';
import { provideHttpClient } from '@angular/common/http';
import { GlobalErrorHandler } from './service/global-error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'outline' } },
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
    provideHttpClient(),
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializer,
      deps: [LocalStorageService],
      multi: true
    }
  ]
};
