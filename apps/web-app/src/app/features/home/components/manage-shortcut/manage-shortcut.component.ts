import { Component, Inject, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { ShortcutService } from 'apps/web-app/src/app/services/shortcut/shortcut.service';
import { TranslateModule } from '@ngx-translate/core';

interface Action {
  icon: string;
  destination: string;
  isActive: boolean;
  name: string;
}

@Component({
  selector: 'app-manage-shortcut',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCardModule,
    MatCheckboxModule,
    FormsModule,
    TranslateModule
  ],
  templateUrl: './manage-shortcut.component.html',
  styleUrls: ['./manage-shortcut.component.css']
})
export class ManageShortcutComponent {
  static readonly PANEL_CLASS = 'create-shortcut-dialog';
  
  @Output() actionsChange = new EventEmitter<Action[]>();
  actions: Action[] = [];
  userId = "7CD4B367-3BAA-41D0-641C-08DD9DC5050B";

  constructor(
    public dialogRef: MatDialogRef<ManageShortcutComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { actions: Action[] },
    private shortcutService: ShortcutService
  ) {
    this.actions = [...data.actions];
  }

  onCheckboxChange(index: number, checked: boolean): void {
    this.actions[index].isActive = checked;
    
    if (checked) {
      // Add shortcut for user
      this.shortcutService.addUserShortcut(this.userId, index + 1).subscribe({
        next: () => {
          console.log('Shortcut added successfully');
        },
        error: (err) => {
          console.error('Error adding shortcut:', err);
          // Revert the change if the API call fails
          this.actions[index].isActive = false;
        }
      });
    } else {
      // Remove shortcut for user
      this.shortcutService.deleteUserShortcut(this.userId, index + 1).subscribe({
        next: () => {
          console.log('Shortcut removed successfully');
        },
        error: (err) => {
          console.error('Error removing shortcut:', err);
          // Revert the change if the API call fails
          this.actions[index].isActive = true;
        }
      });
    }

    this.actionsChange.emit(this.actions);
  }
} 