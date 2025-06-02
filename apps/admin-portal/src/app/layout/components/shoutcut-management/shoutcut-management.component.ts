import { Component, OnInit } from '@angular/core';
import { ShortcutManagementService, Shortcut } from 'apps/admin-portal/src/app/services/shortcut-management';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // <-- Import MatDialog
import { ShoutcutManagementCreateComponent } from '../shoutcut-management/shoutcut-management-create/shoutcut-management-create.component'; // <-- Import your create component

@Component({
  selector: 'app-shoutcut-management',
  standalone: true,
  imports: [CommonModule, MatIconModule,MatDialogModule],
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
        
        this.shortcuts = data;
        this.isLoading = false;
        debugger
      },
      error: () => {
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
}