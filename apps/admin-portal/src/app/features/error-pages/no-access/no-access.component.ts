import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-no-access',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule],
  template: `
    <div class="no-access-container">
      <mat-card class="error-card">
        <mat-card-content>
          <h1>No Access</h1>
          <div class="error-icon">🚫</div>
          <p class="error-message">
            You don't have any roles assigned to your account.
          </p>
          <p class="error-details">
            Please contact your system administrator to request access.
          </p>
          <div class="actions">
            <button mat-raised-button color="warn" (click)="logout()">Logout</button>
            <button mat-raised-button color="primary" (click)="goHome()">Back to Home</button>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .no-access-container {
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

    .actions {
      display: flex;
      gap: 1rem;
      justify-content: center;
    }
  `]
})
export class NoAccessComponent {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
  }

  goHome(): void {
    this.router.navigate(['/']);
  }
}