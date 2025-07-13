import { Component, OnInit } from '@angular/core';
import { ShortcutManagementService, Shortcut } from 'apps/admin-portal/src/app/services/shortcut-management';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button'; // <-- Import MatDialog
import { ShoutcutManagementCreateComponent } from '../shoutcut-management/shoutcut-management-create/shoutcut-management-create.component';
import { ShoutcutManagementEditComponent } from '../shoutcut-management/shoutcut-management-edit/shoutcut-management-edit.component';

@Component({
  selector: 'app-shoutcut-management',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatDialogModule, MatButtonModule],
  templateUrl: './shoutcut-management.component.html',
  styleUrl: './shoutcut-management.component.css'
})
export class ShoutcutManagementComponent implements OnInit {
  shortcuts: Shortcut[] = [];
  isLoading = true;

  constructor(
    private shortcutService: ShortcutManagementService,
    private dialog: MatDialog // <-- Inject MatDialog
  ) {}

  ngOnInit(): void {
    this.loadShortcuts();
  }

  loadShortcuts() {
    this.isLoading = true;
    this.shortcutService.getAllShortcuts().subscribe({
      next: (data) => {
        if (data && Array.isArray(data)) {
          this.shortcuts = data;
        } else {
          this.shortcuts = [];
        }
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading shortcuts:', error);
        this.shortcuts = [];
        this.isLoading = false;
      }
    });
  }

  createNewShortcut() {
    const dialogRef = this.dialog.open(ShoutcutManagementCreateComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadShortcuts(); // Reload shortcuts if a new one was created
      }
    });
  }

  editShortcut(shortcut: Shortcut) {
    const dialogRef = this.dialog.open(ShoutcutManagementEditComponent, {
      width: '500px',
      data: { shortcut: shortcut }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.shortcutService.updateShortcut(result).subscribe({
          next: () => {
            this.loadShortcuts(); // Reload shortcuts after update
          },
          error: (error) => {
            console.error('Error updating shortcut:', error);
          }
        });
      }
    });
  }
}