import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-insufficient-permissions',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  template: `
    <div class="insufficient-permissions-container">
      <mat-card class="error-card">
        <mat-card-content>
          <h1>Insufficient Permissions</h1>
          <div class="error-icon">🔒</div>
          <p class="error-message">
            You don't have permission to access this page.
          </p>
          <p class="error-details" *ngIf="requiredPermission">
            Required permission: <strong>{{ requiredPermission }}</strong>
          </p>
          <div class="actions">
            <button mat-raised-button color="primary" (click)="goBack()">Go Back</button>
            <button mat-raised-button (click)="goHome()">Go to Dashboard</button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .insufficient-permissions-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background-color: #f5f5f5;
    }

    .error-card {
      max-width: 500px;
      text-align: center;
      padding: 2rem;
    }

    h1 {
      color: #333;
      margin-bottom: 1rem;
      font-size: 2.5rem;
    }

    .error-icon {
      font-size: 4rem;
      margin: 1rem 0;
    }

    .error-message {
      font-size: 1.2rem;
      color: #666;
      margin-bottom: 0.5rem;
    }

    .error-details {
      color: #888;
      margin-bottom: 2rem;
    }

    .error-details strong {
      color: #333;
    }

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
  `]
})
export class InsufficientPermissionsComponent {
  requiredPermission: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Get the required permission from query params if available
    this.route.queryParams.subscribe(params => {
      this.requiredPermission = params['permission'] || null;
    });
  }

  goBack(): void {
    window.history.back();
  }

  goHome(): void {
    this.router.navigate(['/dashboard']);
  }
}