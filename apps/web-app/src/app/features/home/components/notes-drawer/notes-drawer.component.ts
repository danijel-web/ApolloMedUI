import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';

@Component({
  selector: 'app-notes-drawer',
  standalone: true,
  templateUrl: './notes-drawer.component.html',
  styleUrls: ['./notes-drawer.component.css'],
  imports: [ SharedUiModule, FormsModule ]
})
export class NotesDrawerComponent {
  @Input() patientName = '';
  @Input() patientId = '';
  @Input() visible = false;
  @Output() close = new EventEmitter<void>();

  notesText = '';

  saveNote() {
    // TODO: Send to backend
    console.log('Saving note for:', this.patientId, this.notesText);
    this.close.emit();
  }
}
