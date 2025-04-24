import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
import {SharedUiModule} from '../../core/shared-ui/shared-ui/angular-material.module';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule
  ],
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  private authService: AuthService = inject(AuthService);

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get userName(): string {
    return this.authService.getUserName() ?? "User"; 
  }

  logout(): void {
    this.authService.logout();
  }

  goToProfile(): void {
    console.log('Navigating to profile...');
  }

  goToSettings(): void {
    console.log('Navigating to settings...');
  }
}
