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
import { MainService } from '../../services/main/main.service';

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
  isSidenavExpanded = false; // Default state is collapsed


  constructor(private mainService: MainService) {}

  sideNavCollapsed = signal(false);
  @Input() set collapsed(val: boolean) {
    this.sideNavCollapsed.set(val);
  }

  ngOnInit(): void {
    // Subscribe to the sidenav state observable
    this.mainService.isSidenavExpanded$.subscribe((state) => {
      this.isSidenavExpanded = state;
    });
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
      routes: 'audit-log',
      requiredPermission: 'AuditLogs.Read'
    }
    ,{
      icon: 'shortcut', // Changed icon
      label: 'Shoutcuts',
      routes: 'shortcut'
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
    // Read the userPermissions signal to make this computed signal reactive
    const currentPermissions = this.permissionService.userPermissions();
    console.log('Sidenav filtering menu. Current permissions:', currentPermissions); // Debug log
    return this.filterMenu(this.baseMenuItems, currentPermissions);
  });

  private filterMenu(items: menuItem[], currentPermissions: string[]): menuItem[] {
    return items
      // Filter based on the permissions signal value passed in
      .filter(item => !item.requiredPermission || currentPermissions.includes(item.requiredPermission))
      .map(item => ({
        ...item,
        // Recursively filter children if they exist, passing current permissions down
        children: item.children ? this.filterMenu(item.children, currentPermissions) : undefined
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
