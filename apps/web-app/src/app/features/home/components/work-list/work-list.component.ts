import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { AppointmentNote, WorkListItem } from '@shared/models/WorkListItem.model';
import { CalendarDialogComponent } from '../calendar-dialog/calendar-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { NotesDrawerComponent } from '../notes-drawer/notes-drawer.component';
import { Router } from '@angular/router';
import { DoctorNotesDrawerComponent } from '../doctor-notes-drawer/doctor-notes-drawer.component';
import { UserNote } from 'apps/web-app/src/app/services/api/user-notes.service';
import { UserNotesService } from 'apps/web-app/src/app/services/api/user-notes.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';
import { th } from 'date-fns/locale';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [
    TranslateModule,
    SharedUiModule,
    NotesDrawerComponent,
    DoctorNotesDrawerComponent,
    MatTooltipModule
  ],
  templateUrl: './work-list.component.html'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];
  worklistDisplayDate: Date = new Date();

  // Loading states for navigation
  isLoadingYesterday = false;
  isLoadingTomorrow = false;

  userNotes: UserNote[] = [];
  selectedUserId = '';

  // Patient notes drawer state
  selectedPatient: WorkListItem | null = null;
  notesDrawerVisible = false;

  // Doctor notes drawer state
  doctorNotesDrawerVisible = false;
  editingNote: UserNote | null = null;

  constructor(
    private patientService: PatientService,
    private dialog: MatDialog,
    private router: Router,
    private userNotesService: UserNotesService,
    private homeService: HomeService
  ) { }

  ngOnInit(): void {
    this.loadWorkList();
    this.homeService.getCurrentUser().subscribe(user => {
      this.selectedUserId = user.userId;
      this.loadDoctorNotes(user.userId);
    });
  }

  private startOfDay(d: Date): Date {
    const x = new Date(d);
    x.setHours(0, 0, 0, 0);
    return x;
  }

  loadDoctorNotes(userId: string) {
    this.userNotesService.getUserNotes(userId).subscribe({
      next: (res) => {
        this.userNotes = res
          .filter(item => item.note && item.note.trim().length > 0)
          .map(item => ({
            id: item.id,
            userId: item.userId,
            note: item.note,
            createdDate: item.createdDate || ''
          }));
      },
      error: (err) => console.error('Failed to load doctor notes', err)
    });
  }

  loadWorkList(delta: number = 0) {
    // Prevent multiple simultaneous requests
    if ((delta === -1 && this.isLoadingYesterday) || (delta === 1 && this.isLoadingTomorrow)) {
      return;
    }

    // Set loading states based on navigation direction
    if (delta === -1) {
      this.isLoadingYesterday = true;
    } else if (delta === 1) {
      this.isLoadingTomorrow = true;
    }

    if (delta !== 0) {
      const d = new Date(this.worklistDisplayDate);
      d.setDate(d.getDate() + delta);
      this.worklistDisplayDate = d;
    }

    const iso = this.startOfDay(this.worklistDisplayDate).toLocaleString('sv-SE').replace(' ', 'T') + '.000Z';

    this.patientService.getWorkList(iso).subscribe({
      next: (res) => {
        this.workList = (res?.data ?? []).map(item => ({
          ...item,
          currentNoteIndex: 0,
          showNotes: false
        }));
      },
      error: (err) => {
        console.error('Failed to load work list', err);
      },
      complete: () => {
        // Clear loading states when request completes
        this.isLoadingYesterday = false;
        this.isLoadingTomorrow = false;
      }
    });
  }

  /** Returns a date relative to the currently displayed day for header labels (yesterday/tomorrow) */
  getLabelDate(offset: number): Date {
    const d = new Date(this.worklistDisplayDate);
    d.setDate(d.getDate() + offset);
    return d;
  }

  // Patient Notes Drawer Section
  openNotes(item: WorkListItem) {
    this.selectedPatient = item;
    this.notesDrawerVisible = true;
  }

  closeNotesDrawer() {
    this.notesDrawerVisible = false;
  }

  onNoteAdded(comment: string) {
    if (this.selectedPatient) {
      if (!this.selectedPatient.notes) {
        this.selectedPatient.notes = [];
      }
      const newNote: AppointmentNote = {
        comment,
        createdDate: new Date().toISOString()
      };
      this.selectedPatient.notes.push(newNote);
      this.selectedPatient.showNotes = true;
    }
  }

  // Calendar Section
  openCalendar() {
    const todayIso = new Date().toISOString();
    this.patientService.getMonthlyVisitEvents(todayIso).subscribe(res => {
      const ref = this.dialog.open(CalendarDialogComponent, {
        data: { appointments: res.data },
        width: '950px'
      });

      ref.afterClosed().subscribe(result => {
        if (result?.date) {
          this.worklistDisplayDate = this.startOfDay(new Date(result.date));
          this.loadWorkList(0);
        }
      });
    });
  }

  viewPatient(item: WorkListItem) {
    this.router.navigate(['/patient-review', item.identifier, item.appointmentId]);
  }

  // Doctor Notes Drawer Section
  openDoctorNotesDrawer() {
    this.editingNote = null;
    this.doctorNotesDrawerVisible = true;
  }

  editDoctorNote(note: UserNote) {
    this.editingNote = note;
    this.doctorNotesDrawerVisible = true;
  }

  closeDoctorNotesDrawer() {
    this.doctorNotesDrawerVisible = false;
  }

  onDoctorNoteAdded(note: UserNote) {
    this.userNotes.unshift(note);
    this.doctorNotesDrawerVisible = false;
  }

  onDoctorNoteEdited(updatedNote: UserNote) {
    const index = this.userNotes.findIndex(n => n.id === updatedNote.id);
    if (index !== -1) {
      this.userNotes[index] = updatedNote;
    }
    this.doctorNotesDrawerVisible = false;
  }

  // ngFor trackBy
  trackByAppointment = (_: number, item: WorkListItem) => item.appointmentId;
}
