import { CommonModule } from '@angular/common';
import { Component, computed, inject, Input, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { AuthService } from '../../services/auth/auth.service';
import { PermissionService } from '@shared/services/permission.service';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { MainService } from '../../services/main/main.service';
import { TranslateModule } from '@ngx-translate/core';
export type menuItem = {
  icon: string;
  label: string; // This should be a translation key
  routes?: string;
  requiredPermission?: string;
  children?: menuItem[];
}

@Component({
  selector: 'app-sidenav',
  imports: [
    MatListModule,
    CommonModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    MatSidenavModule,
    RouterModule,
    TranslateModule // <-- Add TranslateModule here
  ],
  standalone: true,
  templateUrl: './sidenav.component.html',
  styleUrl: './sidenav.component.css'
})
export class SidenavComponent {
  isSidenavExpanded = false;

  constructor(private mainService: MainService) {}

  sideNavCollapsed = signal(false);
  @Input() set collapsed(val: boolean) {
    this.sideNavCollapsed.set(val);
  }

  ngOnInit(): void {
    this.mainService.isSidenavExpanded$.subscribe((state) => {
      this.isSidenavExpanded = state;
    });
  }

  profilePicSize = computed(() => this.sideNavCollapsed() ? '32' : '100');
  expandedItem = signal<string | null>(null);
  toggleExpand(label: string) {
    this.expandedItem.update((current) => current === label ? null : label);
  }

  // Use translation keys for all labels
  private baseMenuItems: menuItem[] = [
    {
      icon: 'dashboard',
      label: 'Dashboard', // translation key: "Dashboard"
      routes: 'dashboard'
    },
    {
      icon: 'group',
      label: 'User Management', // translation key: "User Management"
      requiredPermission: 'UserManagement.Read',
      children: [
        {
          icon: 'person',
          label: 'Users', // translation key: "Users"
          routes: 'user-management/users',
          requiredPermission: 'UserManagement.Read'
        },
        {
          icon: 'security',
          label: 'Roles', // translation key: "Roles"
          routes: 'roles',
          requiredPermission: 'RoleManagement.Read'
        }
      ]
    },
    {
      icon: 'business',
      label: 'Tenant Management', // translation key: "Tenant Management"
      requiredPermission: 'TenantManagement.Read',
      children: [
        {
          icon: 'domain',
          label: 'Tenants', // translation key: "Tenants"
          routes: 'tenant-management/tenants',
          requiredPermission: 'TenantManagement.Read'
        }
      ]
    },
    {
      icon: 'manage_history',
      label: 'Audit Logs', // translation key: "Audit Logs"
      routes: 'audit-log',
      requiredPermission: 'AuditLogs.Read'
    },
    {
      icon: 'shortcut',
      label: 'Shoutcuts', // translation key: "Shoutcuts"
      routes: 'shortcut'
    }
    // Add more items as needed, using translation keys for labels
  ];

  private authService: AuthService = inject(AuthService);
  private permissionService: PermissionService = inject(PermissionService);

  filteredMenuItems = computed(() => {
    const currentPermissions = this.permissionService.userPermissions();
    return this.filterMenu(this.baseMenuItems, currentPermissions);
  });

  private filterMenu(items: menuItem[], currentPermissions: string[]): menuItem[] {
    return items
      .filter(item => !item.requiredPermission || currentPermissions.includes(item.requiredPermission))
      .map(item => ({
        ...item,
        children: item.children ? this.filterMenu(item.children, currentPermissions) : undefined
      }))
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
