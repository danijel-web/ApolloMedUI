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
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CreateUserComponent } from '../create-user/create-user.component'; // Import the CreateUserComponent
import { EditUserComponent } from '../edit-user/edit-user.component';
import { ChangePasswordComponent } from '../change-password/change-password.component'; // Import the EditUserComponent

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
    MatProgressSpinnerModule,
    MatTooltipModule,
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
  userRoles = [];
  displayedColumns: string[] = ['name', 'role', 'action'];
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
    
        this.userRoles = user;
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
        this.roleAdminService.setSystemRoles(this.roles)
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

 changeRole(user:string,role: string, element:any) : void {
    debugger
    this.roleAdminService.setSystemRoles(this.roles)
    this.roleAdminService.setUsername(element)
    this.roleAdminService.setUserRole(role)
    this.openEditUserDialog();

  }
  editUserRole(user: any): void {
    console.log('Edit user role:', user);
    debugger
    this.openCreateUserDialog()
    // Add logic to edit the user's role
  }
  
  toggleUserStatus(user: any): void {
    user.isActive = !user.isActive; // Toggle the user's active status
    console.log(`${user.name} is now ${user.isActive ? 'enabled' : 'disabled'}.`);
    // Optionally, call a service to persist the change to the backend
    // this.userService.updateUserStatus(user.id, user.isActive).subscribe({
    //   next: () => {
    //     this.notificationService.showSuccess(`User ${user.isActive ? 'enabled' : 'disabled'} successfully.`);
    //   },
    //   error: (err) => {
    //     console.error('Error updating user status:', err);
    //     this.notificationService.showError('Failed to update user status. Please try again.');
    //   }
    // });
  }

  openCreateUserDialog(): void {
    
    const dialogRef = this.dialog.open(CreateUserComponent, {
      width: '500px', // Set the width of the dialog
      height: '400px', // Set the height of the dialog
      disableClose: true // Prevent closing the dialog by clicking outside
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('User Data:', result);
        // Handle the created user data (e.g., send it to the server)
      }
    });
  }
  openEditUserDialog(): void {
    const dialogRef = this.dialog.open(EditUserComponent, {
      width: '500px', // Set the width of the dialog
      height: '400px', // Set the height of the dialog
      disableClose: true // Prevent closing the dialog by clicking outside
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadUsers();
        console.log('User Data:', result);
        // Handle the created user data (e.g., send it to the server)
      }
    });
  }

  openChangePasswordDialog(user: any): void {
    const dialogRef = this.dialog.open(ChangePasswordComponent, {
      width: '450px',
      disableClose: true,
      data: {
        userId: user.id,
        userName: user.name
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Password changed successfully');
      }
    });
  }

    deleteUser(userId: string, userName: string): void {
      const confirmMessage = `Are you sure you want to delete user "${userName}"? This action cannot be undone.`;
      
      if (confirm(confirmMessage)) {
        this.roleAdminService.deleteUser(userId).subscribe({
          next: () => {
            this.notificationService.showSuccess('User deleted successfully!');
            this.loadUsers(); // Refresh the user list after deletion
          },
          error: (error) => {
            console.error('Error deleting user:', error);
            this.notificationService.showError('Failed to delete user. Please try again.');
          }
        });
      }
    }

}