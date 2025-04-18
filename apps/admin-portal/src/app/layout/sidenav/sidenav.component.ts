import { CommonModule } from '@angular/common';
import { Component, computed, inject, Input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list'
import { AuthService } from '../../services/auth/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';

export type menuItem = {
  icon: string;
  label: string;
  routes?: string;
  children?: menuItem[];
}

@Component({
  selector: 'app-sidenav',
  imports: [MatListModule, CommonModule, MatIconModule, MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatSidenavModule,
    RouterModule],
  standalone: true,
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.css'
})
export class SidenavComponent {

  sideNavCollapsed = signal(false);
  @Input() set collapsed(val: boolean) {
    this.sideNavCollapsed.set(val);
  }

  profilePicSize = computed(() => this.sideNavCollapsed() ? '32' : '100')
  expandedItem = signal<string | null>(null);
  toggleExpand(label: string) {
    this.expandedItem.update((current) => current === label ? null : label);
  }

  menuItems = signal<menuItem[]>([
    {
      icon: 'dashboard',
      label: 'Dashboard',
      routes: 'dashboard'
    },
    {
      icon: 'video_library',
      label: 'User Management',
      children: [
        {
          icon: 'person',
          label: 'Users',
          routes: 'user-management/users'
        },
        {
          icon: 'security',
          label: 'Roles / Features',
          routes: 'user-management/roles-features'
        }
      ]
    },
    {
      icon: 'analytics',
      label: 'Audit',
      children: [
        {
          icon: 'login',
          label: 'Login Logs',
          routes: 'audit/login-logs'
        }
      ]
    }
  ]);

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
