import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Shortcut } from 'apps/admin-portal/src/app/services/shortcut-management';

@Component({
  selector: 'app-shoutcut-management-edit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './shoutcut-management-edit.component.html',
  styleUrl: './shoutcut-management-edit.component.css'
})
export class ShoutcutManagementEditComponent implements OnInit {
  shortcut: Shortcut;
  availableIcons = [
    'home', 'person', 'settings', 'dashboard', 'calendar', 'notifications',
    'favorite', 'star', 'bookmark', 'search', 'add', 'edit', 'delete',
    'visibility', 'visibility_off', 'lock', 'unlock', 'key', 'security',
    'account_circle', 'group', 'business', 'store', 'local_hospital',
    'medical_services', 'healing', 'medication', 'event_note', 'schedule'
  ];

  constructor(
    public dialogRef: MatDialogRef<ShoutcutManagementEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { shortcut: Shortcut }
  ) {
    this.shortcut = { ...data.shortcut };
  }

  ngOnInit(): void {
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSave(): void {
    if (this.shortcut.name && this.shortcut.screenUrl) {
      this.dialogRef.close(this.shortcut);
    }
  }

  selectIcon(icon: string): void {
    this.shortcut.icon = icon;
  }
} 