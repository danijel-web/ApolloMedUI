import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-insufficient-permissions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="insufficient-permissions-container">
      <div class="error-content">
        <h1>Insufficient Permissions</h1>
        <div class="error-icon">🔒</div>
        <p class="error-message">
          You don't have permission to access this page.
        </p>
        <p class="error-details" *ngIf="requiredPermission">
          Required permission: <strong>{{ requiredPermission }}</strong>
        </p>
        <div class="actions">
          <button class="btn-primary" (click)="goBack()">Go Back</button>
          <button class="btn-secondary" (click)="goHome()">Go to Home</button>
        </div>
      </div>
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

    .error-details strong {
      color: #333;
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
      background-color: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background-color: #0056b3;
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
    this.router.navigate(['/home']);
  }
}