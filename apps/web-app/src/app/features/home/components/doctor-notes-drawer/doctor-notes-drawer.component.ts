import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { UserNotesService } from 'apps/web-app/src/app/services/api/user-notes.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-doctor-notes-drawer',
  standalone: true,
  templateUrl: './doctor-notes-drawer.component.html',
  styleUrls: ['./doctor-notes-drawer.component.css'],
  imports: [SharedUiModule, FormsModule]
})
export class DoctorNotesDrawerComponent {

  @Input() userId: string = '';
  @Input() visible = false;
  @Output() close = new EventEmitter<void>();
  @Output() noteAdded = new EventEmitter<string>();

  loading = false;
  notesText = '';

  constructor(private userNotesService: UserNotesService, private snackBar: MatSnackBar) { }

  saveNote() {
    
    if (!this.notesText.trim()) return;

    this.loading = true;

    this.userNotesService.addNote({ userId: this.userId, comment: this.notesText.trim() }).subscribe({
      next: () => {
        
        this.loading = false;
        this.snackBar.open('Note added successfully!', 'Close', {
          duration: 3000,
          panelClass: ['bg-green-600', 'text-white']
        });
        this.noteAdded.emit(this.notesText.trim());
        this.close.emit();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Failed to add note. Try again.', 'Close', {
          duration: 3000,
          panelClass: ['bg-red-600', 'text-white']
        });
        console.error('Failed to save doctor note:', err);
      }
    });
  }
}
