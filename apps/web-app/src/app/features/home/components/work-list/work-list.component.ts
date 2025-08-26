import { Component, Input, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { AppointmentNote, WorkListItem } from '@shared/models/WorkListItem.model';
import { CalendarDialogComponent } from '../calendar-dialog/calendar-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { NotesDrawerComponent } from '../notes-drawer/notes-drawer.component';
import { Router } from '@angular/router';
// import { DoctorNotesDrawerComponent } from '../doctor-notes-drawer/doctor-notes-drawer.component';
import { UserNote } from 'apps/web-app/src/app/services/api/user-notes.service';
import { UserNotesService } from 'apps/web-app/src/app/services/api/user-notes.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [TranslateModule, SharedUiModule, NotesDrawerComponent, MatTooltipModule],
  templateUrl: './work-list.component.html',
  styleUrl: './work-list.component.css'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];
  worklistDisplayDate = new Date();

  userNotes: UserNote[] = [];
  selectedUserId: string = '';
  navConfig = {
    yesterday: [
      null,
      { label: 'TODAYS_LIST', icon: 'chevron_right', select: 'today', delta: 0 }
    ],
    today: [
      { label: 'YESTERDAYS_LIST', icon: 'chevron_left', select: 'yesterday', delta: -1 },
      { label: 'TOMORROWS_LIST', icon: 'chevron_right', select: 'tomorrow', delta: 1 }
    ],
    tomorrow: [
      { label: 'TODAYS_LIST', icon: 'chevron_left', select: 'today', delta: 0 },
      null
    ]
  };
  
  selectDay = 'today';
  
  navigate(btn) {
    if (!btn) return;
    this.loadWorkList(btn.delta);
    this.selectDay = btn.select;
  }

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

  loadDoctorNotes(userId: string) {
    this.userNotesService.getUserNotes(userId).subscribe({
      next: (res) => {
        console.log('Doctor notes loaded:', res);
        this.userNotes = res
          .filter(item => item.note && item.note.trim().length > 0)
          .map(item => ({
            id: item.id,
            userId: item.userId,
            note: item.note,
            createdDate: item.createdDate || ''
          }));
      },
      error: (err) => {
        console.error('Failed to load doctor notes', err);
      }
    });
  }

  loadWorkList(offset: number = 0) {
    const targetDate = new Date();
    targetDate.toUTCString();
    targetDate.setDate(targetDate.getDate() + offset);
    this.worklistDisplayDate = targetDate;
    this.patientService.getWorkList(this.worklistDisplayDate.toUTCString()).subscribe({
      next: (res) => {
        this.workList = res.data.map(item => ({
          ...item,
          currentNoteIndex: 0,
          showNotes: false
        }));
      },
      error: (err) => {
        console.error('Failed to load work list', err);
      }
    });
  }

  // Patient Notes Drawer Section

  selectedPatient: WorkListItem | null = null;
  notesDrawerVisible = false;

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
        createdDate: new Date().toISOString(),
      };

      this.selectedPatient.notes.push(newNote);
      this.selectedPatient.showNotes = true;
    }
  }

  // Calendar Section

  openCalendar() {
    const today = new Date().toISOString();
    this.patientService.getMonthlyVisitEvents(today).subscribe(res => {
      this.dialog.open(CalendarDialogComponent, {
        data: { appointments: res.data },
        width: '950px',
      });
    });
  }

  viewPatient(item: WorkListItem) {
    this.router.navigate(['/patient-review', item.identifier, item.appointmentId]);
  }

  // Doctor Notes Drawer Section

  doctorNotesDrawerVisible = false;
  editingNote: UserNote | null = null;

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
}
