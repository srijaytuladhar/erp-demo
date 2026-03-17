import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    console.error('===== GLOBAL ERROR CAUGHT =====');
    console.error(error);
    // You could also log this to localStorage for debugging purposes
    const logs = JSON.parse(localStorage.getItem('error_logs') || '[]');
    logs.push({
      timestamp: new Date().toISOString(),
      message: error.message || error.toString(),
      stack: error.stack
    });
    localStorage.setItem('error_logs', JSON.stringify(logs.slice(-20))); // Keep last 20 logs
  }
}
