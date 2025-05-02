import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Import FormsModule for two-way binding
import { RoleAdminService } from 'apps/admin-portal/src/app/services/role-admin.service';
import { NotificationService } from '@shared/services/notification.service';
import { MatDialog } from '@angular/material/dialog';
import { RoleDto, UserDto } from '@shared/models/admin/roles/role.dto';
import { HasPermissionDirective } from '@shared/directives/has-permission.directive'; // Import the directive

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [
    RouterModule,
    MatIconModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    CommonModule,
    FormsModule, // Add FormsModule for two-way binding
    HasPermissionDirective
  ],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent {
  dataSource = new MatTableDataSource<RoleDto>();
  users: UserDto[] = [];
  roles: RoleDto[] = [];
  userRoles = [
    { name: 'Test-User', role: 'SystemAdmin' }
  ];
  displayedColumns: string[] = ['name', 'role'];
  isLoading = false;

  // Properties for two-way binding
  selectedUser: string | null = null;
  selectedRole: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private roleAdminService: RoleAdminService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadRoles();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.roleAdminService.getUsers().subscribe({
      next: (user) => {
        this.users = user;
        this.isLoading = false;
        console.log('Users loaded:', user);
      },
      error: (err: Error) => {
        console.error('Error loading users:', err);
        this.notificationService.showError(`Failed to load users: ${err.message}`);
        this.isLoading = false;
      }
    });
  }

  loadRoles(): void {
    this.isLoading = true;
    this.roleAdminService.getRoles().subscribe({
      next: (roles) => {
        this.roles = roles;
        this.isLoading = false;
        console.log('Roles loaded:', roles);
      },
      error: (err: Error) => {
        console.error('Error loading roles:', err);
        this.notificationService.showError(`Failed to load roles: ${err.message}`);
        this.isLoading = false;
      }
    });
  }

 changeRole() : void {
    console.log('Selected User ID:', this.selectedUser);
    console.log('Selected Role ID:', this.selectedRole);

    if (this.selectedUser && this.selectedRole) {
      this.roleAdminService.changeUserRole(this.selectedUser, this.selectedRole).subscribe({
        next: () => {
          this.notificationService.showSuccess('Role changed successfully.');
          this.loadUsers(); // Reload the user list
        },
        error: (err: Error) => {
          console.error('Error changing role:', err);
          this.notificationService.showError('Failed to change role. Please try again.');
        }
      });
    } else {
      console.warn('Please select both a user and a role.');
    }
  }
}