import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ShortcutManagementService, Shortcut } from 'apps/admin-portal/src/app/services/shortcut-management';

@Component({
  selector: 'app-shoutcut-management-create',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatInputModule
  ],
  templateUrl: './shoutcut-management-create.component.html',
  styleUrl: './shoutcut-management-create.component.css'
})
export class ShoutcutManagementCreateComponent {
  shortcut: Shortcut = {
    name: '',
    icon: '',
    screenUrl: ''
  };
  isLoading = false;
  successMsg = '';
  errorMsg = '';

  constructor(
    private shortcutService: ShortcutManagementService,
    public dialogRef?: MatDialogRef<ShoutcutManagementCreateComponent>
  ) {}

  addNewShortcut() {
    this.successMsg = '';
    this.errorMsg = '';
    this.isLoading = true;
    
    // Debug: Log the shortcut data being sent
    console.log('Sending shortcut data:', this.shortcut);
    console.log('Shortcut name:', this.shortcut.name);
    console.log('Shortcut icon:', this.shortcut.icon);
    console.log('Shortcut screenUrl:', this.shortcut.screenUrl);
    
    this.shortcutService.addNewShortcut(this.shortcut).subscribe({
      next: (response) => {
        console.log('Shortcut created successfully:', response);
        this.successMsg = 'Shortcut created successfully!';
        this.shortcut = { name: '', icon: '', screenUrl: '' };
        this.isLoading = false;
        if (this.dialogRef) {
          this.dialogRef.close(true);
        }
      },
      error: (error) => {
        console.error('Error creating shortcut:', error);
        if (error.error && error.error.message) {
          this.errorMsg = error.error.message;
        } else if (error.status === 400) {
          this.errorMsg = 'Invalid shortcut data. Please check all fields.';
        } else if (error.status === 500) {
          this.errorMsg = 'Server error. Please try again later.';
        } else {
          this.errorMsg = 'Failed to create shortcut. Please try again.';
        }
        this.isLoading = false;
      }
    });
  }

  closeDialog() {
    if (this.dialogRef) {
      this.dialogRef.close(false);
    }
  }
}