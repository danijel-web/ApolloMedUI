import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RoleAdminService } from 'apps/admin-portal/src/app/services/role-admin.service';
import { NotificationService } from '@shared/services/notification.service';
import { ChangePasswordRequest } from '@shared/models/admin/change-password.model';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent {
  changePasswordData: ChangePasswordRequest = {
    userId: '',
    newPassword: '',
    confirmPassword: ''
  };

  hideNewPassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  constructor(
    private dialogRef: MatDialogRef<ChangePasswordComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { userId: string; userName: string },
    private roleAdminService: RoleAdminService,
    private notificationService: NotificationService
  ) {
    this.changePasswordData.userId = data.userId;
  }

  onSubmit(): void {
    if (this.changePasswordData.newPassword !== this.changePasswordData.confirmPassword) {
      this.notificationService.showError('New password and confirm password do not match.');
      return;
    }

    this.isLoading = true;
    this.roleAdminService.changePassword(this.changePasswordData).subscribe({
      next: (response) => {
        this.isLoading = false;
        if (response.success) {
          this.notificationService.showSuccess('Password changed successfully!');
          this.dialogRef.close(true);
        } else {
          this.notificationService.showError(response.message || 'Failed to change password.');
        }
      },
      error: (error) => {
        this.isLoading = false;
        console.error('Error changing password:', error);
        this.notificationService.showError('An error occurred while changing the password. Please try again.');
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
} 