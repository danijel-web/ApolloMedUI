import { Component, Input, Output, EventEmitter, HostListener, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { UserNotesService, UserNote } from 'apps/web-app/src/app/services/api/user-notes.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-doctor-notes-drawer',
  standalone: true,
  templateUrl: './doctor-notes-drawer.component.html',
  styleUrls: ['./doctor-notes-drawer.component.css'],
  imports: [SharedUiModule, FormsModule, TranslateModule]
})
export class DoctorNotesDrawerComponent implements OnInit {

  @Input() userId: string = '';
  @Input() visible = false;
  @Input() editingNote: UserNote | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() noteAdded = new EventEmitter<UserNote>();
  @Output() noteEdited = new EventEmitter<UserNote>();

  loading = false;
  notesText = '';
  rows = 8;

  constructor(
    private userNotesService: UserNotesService, 
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.calculateRows();
  }

  ngOnChanges() {
    this.notesText = this.editingNote?.note || '';
  }

  @HostListener('window:resize')
  onResize() {
    this.calculateRows();
  }

  private calculateRows() {
    const availableHeight = window.innerHeight - 400; // Adjust for full height coverage
    this.rows = Math.max(8, Math.floor(availableHeight / 24)); // minimum 8 rows for better usability
    this.cdr.detectChanges();
  }

  get isEditMode(): boolean {
    return !!this.editingNote;
  }

  saveNote() {
    if (!this.notesText.trim()) return;

    this.loading = true;

    if (this.editingNote) {
      // EDIT Note

      this.userNotesService.editNote({
        id: this.editingNote.id!,
        comment: this.notesText.trim()
      }).subscribe({
        next: () => {
          this.loading = false;
          this.snackBar.open('Note updated successfully!', 'Close', { duration: 3000, panelClass: ['bg-green-600', 'text-[var(--color-content_73)]'] });
          const updatedNote: UserNote = { ...this.editingNote!, note: this.notesText.trim() };
          this.noteEdited.emit(updatedNote);
          this.close.emit();
        },
        error: (err) => {
          this.loading = false;
          this.snackBar.open('Failed to update note. Try again.', 'Close', { duration: 3000, panelClass: ['bg-red-600', 'text-[var(--color-content_73)]'] });
          console.error('Failed to update doctor note:', err);
        }
      });
    } else {

      // ADD Note

      this.userNotesService.addNote({ userId: this.userId, comment: this.notesText.trim() }).subscribe({
        next: (res) => {
          this.loading = false;
          this.snackBar.open('Note added successfully!', 'Close', { duration: 3000, panelClass: ['bg-green-600', 'text-[var(--color-content_73)]'] });
          const newNote: UserNote = { id: res.id, userId: this.userId, note: this.notesText.trim(), createdDate: new Date().toISOString() };
          this.noteAdded.emit(newNote);
          this.close.emit();
        },
        error: (err) => {
          this.loading = false;
          this.snackBar.open('Failed to add note. Try again.', 'Close', { duration: 3000, panelClass: ['bg-red-600', 'text-[var(--color-content_73)]'] });
          console.error('Failed to save doctor note:', err);
        }
      });
    }
  }
}
