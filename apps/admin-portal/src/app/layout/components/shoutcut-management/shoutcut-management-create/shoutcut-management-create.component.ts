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
    this.shortcutService.addNewShortcut(this.shortcut).subscribe({
      next: () => {
        debugger
        this.successMsg = 'Shortcut created successfully!';
        this.shortcut = { name: '', icon: '', screenUrl: '' };
        this.isLoading = false;
        if (this.dialogRef) {
          this.dialogRef.close(true);
        }
      },
      error: () => {
        debugger
        this.errorMsg = 'Failed to create shortcut.';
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