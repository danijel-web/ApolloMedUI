import { Injectable } from '@angular/core';

/**
 * Service for displaying notifications to the user.
 * Initially logs to console, can be enhanced later (e.g., with Angular Material Snackbar).
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }

  /**
   * Displays an error notification.
   * @param message The error message to display.
   */
  showError(message: string): void {
    // TODO: Replace with a more user-friendly notification mechanism (e.g., Snackbar)
    console.error('Notification Service Error:', message);
  }

  /**
   * Displays a success notification.
   * @param message The success message to display.
   */
  showSuccess(message: string): void {
    // TODO: Implement success notifications if needed
    console.log('Notification Service Success:', message);
  }

  // Add other notification types (info, warning) as needed
}