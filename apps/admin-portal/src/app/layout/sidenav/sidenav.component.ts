import { CommonModule } from '@angular/common';
import { Component, computed, inject, Input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../../services/auth/auth.service';
import { PermissionService } from '@shared/services/permission.service'; // Import PermissionService using alias
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';

export type menuItem = {
  icon: string;
  label: string;
  routes?: string;
  requiredPermission?: string; // Add optional permission requirement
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

  // Base menu structure - permissions will be checked by computed signal
  private baseMenuItems: menuItem[] = [
    {
      icon: 'dashboard',
      label: 'Dashboard',
      routes: 'dashboard' // Assuming dashboard is always visible if logged in
    },
    {
      icon: 'group', // Changed icon for clarity
      label: 'User Management',
      requiredPermission: 'UserManagement.Read', // Requires at least read to see the section
      children: [
        {
          icon: 'person',
          label: 'Users',
          routes: 'user-management/users', // Specific route for users list/management
          requiredPermission: 'UserManagement.Read' // Requires read to see users link
        },
        {
          icon: 'security',
          label: 'Roles', // Changed label for clarity
          routes: 'roles', // Matches the route defined in app.routes.ts
          requiredPermission: 'RoleManagement.Read' // Requires role read permission
        }
      ]
    },
    {
      icon: 'manage_history', // Changed icon
      label: 'Audit Logs',
      routes: 'audit/login-logs', // Direct route example
      requiredPermission: 'AuditLogs.Read' // Requires audit read permission
    }
    // Add other top-level menu items following this pattern
    // {
    //   icon: 'calendar_month',
    //   label: 'Appointments',
    //   routes: 'appointments',
    //   requiredPermission: 'Appointment.Read'
    // },
    // {
    //   icon: 'medication',
    //   label: 'Medications',
    //   routes: 'medications',
    //   requiredPermission: 'Medication.Read'
    // }
  ];

  private authService: AuthService = inject(AuthService);
  private permissionService: PermissionService = inject(PermissionService); // Inject PermissionService

  // Computed signal to filter menu items based on permissions
  filteredMenuItems = computed(() => {
    return this.filterMenu(this.baseMenuItems);
  });

  private filterMenu(items: menuItem[]): menuItem[] {
    return items
      .filter(item => !item.requiredPermission || this.permissionService.hasPermission(item.requiredPermission))
      .map(item => ({
        ...item,
        // Recursively filter children if they exist
        children: item.children ? this.filterMenu(item.children) : undefined
      }))
      // Optional: Remove parent items if they have no visible children after filtering
      .filter(item => !item.children || item.children.length > 0);
  }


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
