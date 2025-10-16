import { Component, HostListener, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';
import { th } from 'date-fns/locale';

import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';
import { UserNote } from 'apps/web-app/src/app/services/api/user-notes.service';
import { UserNotesService } from 'apps/web-app/src/app/services/api/user-notes.service';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { AppointmentNote, WorkListItem } from '@shared/models/WorkListItem.model';
import { CalendarDialogComponent } from '../calendar-dialog/calendar-dialog.component';
import { DoctorNotesDrawerComponent } from '../doctor-notes-drawer/doctor-notes-drawer.component';
import { UserNote } from 'apps/web-app/src/app/services/api/user-notes.service';
import { UserNotesService } from 'apps/web-app/src/app/services/api/user-notes.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [
    TranslateModule,
    SharedUiModule,
    NotesDrawerComponent,
    DoctorNotesDrawerComponent,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './work-list.component.html',
  styleUrl: './work-list.component.scss'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];
  worklistDisplayDate: Date = new Date();

  // Loading states
  isLoadingYesterday = false;
  isLoadingTomorrow = false;
  isLoadingList = false;       // full-card overlay
  isCalendarBusy = false;      // calendar chip spinner + guard

  userNotes: UserNote[] = [];
  selectedUserId: string = '';

  navConfig = {
    yesterday: [null, { label: 'TODAYS_LIST', icon: 'chevron_right', select: 'today', delta: 1 }],
    today: [{ label: 'YESTERDAYS_LIST', icon: 'chevron_left', select: 'yesterday', delta: -1 },
    { label: 'TOMORROWS_LIST', icon: 'chevron_right', select: 'tomorrow', delta: 1 }],
    tomorrow: [{ label: 'TODAYS_LIST', icon: 'chevron_left', select: 'today', delta: -1 }, null]
  };


  selectDay = 'today';
  screenWidth: number = 0;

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

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.loadWorkList(); // initial load shows overlay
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
    // nav spinners
    if (delta === -1) this.isLoadingYesterday = true;
    else if (delta === 1) this.isLoadingTomorrow = true;

    // always show overlay while fetching
    this.isLoadingList = true;

    // update date if navigating
    if (delta !== 0) {
      const d = new Date(this.worklistDisplayDate);
      d.setDate(d.getDate() + delta);
      this.worklistDisplayDate = d;
    }

    const iso = this.startOfDay(this.worklistDisplayDate)
      .toLocaleString('sv-SE')
      .replace(' ', 'T') + '.000Z';

    this.patientService.getWorkList(iso)
      .pipe(finalize(() => {
        // clear all loaders in one place
        this.isLoadingYesterday = false;
        this.isLoadingTomorrow = false;
        this.isLoadingList = false;
        // if this fetch was triggered from calendar, clear its busy too
        this.isCalendarBusy = false;
      }))
      .subscribe({
        next: (res) => {
          this.workList = (res?.data ?? []).map(item => ({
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

  /** Header labels (yesterday/tomorrow) */
  getLabelDate(offset: number): Date {
    const d = new Date(this.worklistDisplayDate);
    d.setDate(d.getDate() + offset);
    return d;
  }

  // Patient Notes Drawer
  openNotes(item: WorkListItem) {
    this.selectedPatient = item;
    this.notesDrawerVisible = true;
  }
  closeNotesDrawer() {
    this.notesDrawerVisible = false;
  }
  onNoteAdded(comment: string) {
    if (this.selectedPatient) {
      if (!this.selectedPatient.notes) this.selectedPatient.notes = [];
      const newNote: AppointmentNote = {
        comment,
        createdDate: new Date().toISOString()
      };
      this.selectedPatient.notes.push(newNote);
      this.selectedPatient.showNotes = true;
    }
  }

  // Calendar
  openCalendar() {
    if (this.isCalendarBusy || this.isLoadingList) return; // guard double-open
    this.isCalendarBusy = true;

    const todayIso = new Date().toISOString();
    this.patientService.getMonthlyVisitEvents(todayIso)
      .subscribe({
        next: (res) => {
          const ref = this.dialog.open(CalendarDialogComponent, {
            data: { appointments: res.data },
            width: '950px'
          });

          ref.afterClosed().subscribe(result => {
            if (result?.date) {
              this.worklistDisplayDate = this.startOfDay(new Date(result.date));
              // triggers overlay; finalize() will clear isCalendarBusy
              this.loadWorkList(0);
            } else {
              // user closed without selection
              this.isCalendarBusy = false;
            }
          });
        },
        error: (err) => {
          console.error('Failed to load monthly visit events', err);
          this.isCalendarBusy = false;
        }
      });
  }

  viewPatient(item: WorkListItem) {
    this.router.navigate(['/patient-review', item.identifier, item.appointmentId]);
  }

  // Doctor Notes Drawer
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
    if (index !== -1) this.userNotes[index] = updatedNote;
    this.doctorNotesDrawerVisible = false;
  }

  // ngFor trackBy
  trackByAppointment = (_: number, item: WorkListItem) => item.appointmentId;

  get workListItemsHeight(): string {
    if (this.screenWidth > 1536) {
      return 'calc(100vh - 546px)';
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return 'calc(100vh - 540px)';
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return 'calc(100vh - 499px)';
    } else if (this.screenWidth > 1000 && this.screenWidth < 1024) {
      return 'calc(100vh - 470px)';
    } else if (this.screenWidth > 768 && this.screenWidth < 1000) {
      return 'calc(100vh - 545px)';
    } else if (this.screenWidth > 640 && this.screenWidth < 768) {
      return 'calc(100vh - 605px)';
    } else {
      return 'calc(100vh - 605px)';
    }
  }
}
