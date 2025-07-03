import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth/auth.service';

@Component({
  selector: 'app-no-access',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="no-access-container">
      <div class="error-content">
        <h1>No Access</h1>
        <div class="error-icon">🚫</div>
        <p class="error-message">
          You don't have any roles assigned to your account.
        </p>
        <p class="error-details">
          Please contact your system administrator to request access.
        </p>
        <div class="actions">
          <button class="btn-primary" (click)="logout()">Logout</button>
          <button class="btn-secondary" (click)="goHome()">Back to Home</button>
        </div>
      </div>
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

    .error-content {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      max-width: 500px;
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

    button {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary {
      background-color: #dc3545;
      color: white;
    }

    .btn-primary:hover {
      background-color: #c82333;
    }

    .btn-secondary {
      background-color: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background-color: #5a6268;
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