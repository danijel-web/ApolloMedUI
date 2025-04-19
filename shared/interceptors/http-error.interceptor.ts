import { Injectable, inject } from '@angular/core';
import {
  HttpEvent,
  HttpInterceptor,
  HttpHandler,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NotificationService } from '@shared/services/notification.service';
import { ApiErrorResponse } from '@shared/models/api-error-response.model'; // Corrected to relative path

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {

  private notificationService = inject(NotificationService);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unknown error occurred!';

        // Try to extract message from standard ApiErrorResponse format
        if (error.error instanceof ErrorEvent) {
          // Client-side or network error
          errorMessage = `Network error: ${error.error.message}`;
        } else if (error.error && typeof error.error === 'object') {
          // Backend returned a JSON error response
          // Check if it matches our ApiErrorResponse structure
          const apiError = error.error as ApiErrorResponse;
          if (apiError.message) {
            errorMessage = `Error ${apiError.statusCode || error.status}: ${apiError.message}`;
          } else {
            // Fallback if it's a different JSON structure
            errorMessage = `Server error: ${error.status} ${error.statusText}`;
          }
        } else {
          // Backend returned non-JSON error or other issue
          errorMessage = `Server error: ${error.status} ${error.statusText}`;
        }

        // Display the error message using the NotificationService
        this.notificationService.showError(errorMessage);

        // Re-throw the error to propagate it to the subscriber
        return throwError(() => error);
      })
    );
  }
}