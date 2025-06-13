import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

interface ShortcutData {
  name: string;
  url: string;
  icon: string;
  isActive: boolean;
}

@Component({
  selector: 'app-create-shortcut-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    FormsModule,
    AppInputComponent
  ],
  templateUrl: './create-shortcut-dialog.component.html',
  styleUrls: ['./create-shortcut-dialog.component.css']
})
export class CreateShortcutDialogComponent {
  static readonly PANEL_CLASS = 'create-shortcut-dialog';

  shortcut: ShortcutData;
  isEditMode: boolean;

  namePattern = /^[a-zA-Z0-9\s]{2,50}$/;
  urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$|^http:\/\/localhost(:\d+)?(\/[\w-./?%&=]*)?$/;

  selectedIcon: string;
  isNameValid: boolean = false;
  isUrlValid: boolean = false;

  iconList = [
    { name: 'link', text: 'Link' },
    { name: 'home', text: 'Home' },
    { name: 'person', text: 'Person' },
    { name: 'settings', text: 'Settings' },
    { name: 'dashboard', text: 'Dashboard' },
    { name: 'calendar_today', text: 'Calendar' },
    { name: 'description', text: 'Document' },
    { name: 'folder', text: 'Folder' },
    { name: 'star', text: 'Star' },
    { name: 'favorite', text: 'Favorite' },
    { name: 'bookmark', text: 'Bookmark' },
    { name: 'local_hospital', text: 'Hospital' },
    { name: 'medical_services', text: 'Medical' },
    { name: 'medication', text: 'Medication' },
    { name: 'event_note', text: 'Event' }
  ];

  constructor(
    private dialogRef: MatDialogRef<CreateShortcutDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { shortcut: ShortcutData }
  ) {
    this.isEditMode = !!data;
    this.shortcut = data ? { ...data.shortcut } : {
      name: '',
      url: '',
      icon: 'link',
      isActive: true
    };
    this.selectedIcon = this.shortcut.icon;
    
    // Set initial validation state for edit mode
    if (this.isEditMode) {
      this.validateName();
      this.validateUrl();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  isFormValid(): boolean {
    return this.isNameValid && this.isUrlValid && this.shortcut.name.trim() !== '' && this.shortcut.url.trim() !== '';
  }

  createShortcut(): void {
    if (this.isFormValid()) {
      this.shortcut.icon = this.selectedIcon;
      this.dialogRef.close(this.shortcut);
    }
  }

  onNameChange(value: string) {
    this.shortcut.name = value;
    this.validateName();
  }

  onNameValidation(isValid: boolean) {
    this.isNameValid = isValid;
  }

  onUrlChange(value: string) {
    this.shortcut.url = value;
    this.validateUrl();
  }

  onUrlValidation(isValid: boolean) {
    this.isUrlValid = isValid;
  }

  private validateName(): void {
    this.isNameValid = this.namePattern.test(this.shortcut.name) && this.shortcut.name.trim() !== '';
  }

  private validateUrl(): void {
    this.isUrlValid = this.urlPattern.test(this.shortcut.url) && this.shortcut.url.trim() !== '';
  }

  selectIcon(iconName: string): void {
    this.selectedIcon = iconName;
  }
} 