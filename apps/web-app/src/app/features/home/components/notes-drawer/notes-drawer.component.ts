import { Component, Input, Output, EventEmitter, HostListener, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-notes-drawer',
  standalone: true,
  templateUrl: './notes-drawer.component.html',
  styleUrls: ['./notes-drawer.component.css'],
  imports: [SharedUiModule, FormsModule, TranslateModule, AppInputComponent]
})
export class NotesDrawerComponent implements OnInit {

  @Input() appointmentId: string = '';
  @Input() patientName = '';
  @Input() patientId = '';
  @Input() visible = false;
  @Output() close = new EventEmitter<void>();
  @Output() noteAdded = new EventEmitter<string>();
  loading = false;
  notesText = '';
  rows = 8;

  assignPatient = false;

  assignedPatientName = '';

  constructor(private patientService: PatientService, private snackBar: MatSnackBar, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.calculateRows();
  }

  @HostListener('window:resize')
  onResize() {
    this.calculateRows();
  }

  private calculateRows() {
    const availableHeight = window.innerHeight - 610; // 100vh - 536px
    this.rows = Math.max(3, Math.floor(availableHeight / 21)); // minimum 3 rows for usability
    this.cdr.detectChanges();
  }

  saveNote() {
    if (!this.notesText.trim()) return;

    this.loading = true;

    this.patientService.addNoteToAppointment(this.appointmentId, this.notesText.trim()).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('Note added successfully!', 'Close', {
          duration: 3000,
          panelClass: ['bg-green-600', 'text-[var(--color-content_73)]']
        });
        this.noteAdded.emit(this.notesText.trim());
        this.close.emit();
      },
      error: (err) => {
        this.loading = false;
        this.snackBar.open('Failed to add note. Try again.', 'Close', {
          duration: 3000,
          panelClass: ['bg-red-600', 'text-[var(--color-content_73)]']
        });
        console.error('Failed to save note:', err);
      }
    });
  }
}