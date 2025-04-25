import { Injectable, inject } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar'; // Import MatSnackBar

/**
 * Service for displaying notifications to the user using Angular Material Snackbar.
 */
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private snackBar = inject(MatSnackBar);

  // Default configuration for snackbars
  private config: MatSnackBarConfig = {
    duration: 5000, // Default duration 5 seconds
    horizontalPosition: 'center',
    verticalPosition: 'bottom',
  };

  constructor() { }

  /**
   * Displays an error notification.
   * @param message The error message to display.
   * @param action Optional action text (e.g., 'Dismiss').
   * @param config Optional custom configuration.
   */
  showError(message: string, action: string = 'Dismiss', config?: MatSnackBarConfig): void {
    this.snackBar.open(message, action, {
      ...this.config,
      panelClass: ['snackbar-error'], // Add custom CSS class for styling
      ...config, // Allow overriding defaults
    });
    console.error('Notification Service Error:', message); // Keep console log for debugging
  }

  /**
   * Displays a success notification.
   * @param message The success message to display.
   * @param action Optional action text.
   * @param config Optional custom configuration.
   */
  showSuccess(message: string, action?: string, config?: MatSnackBarConfig): void {
    this.snackBar.open(message, action, {
      ...this.config,
      panelClass: ['snackbar-success'], // Add custom CSS class for styling
      ...config,
    });
     console.log('Notification Service Success:', message); // Keep console log
  }

   /**
   * Displays an informational notification.
   * @param message The info message to display.
   * @param action Optional action text.
   * @param config Optional custom configuration.
   */
  showInfo(message: string, action?: string, config?: MatSnackBarConfig): void {
    this.snackBar.open(message, action, {
      ...this.config,
      panelClass: ['snackbar-info'], // Add custom CSS class for styling
      ...config,
    });
     console.log('Notification Service Info:', message); // Keep console log
  }

  // Add other notification types (warning) as needed
}