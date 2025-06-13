import { Component, Input, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { AppointmentNote, WorkListItem } from '@shared/models/WorkListItem.model';
import { CalendarDialogComponent } from '../calendar-dialog/calendar-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { NotesDrawerComponent } from '../notes-drawer/notes-drawer.component'
import { Router } from '@angular/router';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [TranslateModule, SharedUiModule, NotesDrawerComponent],
  templateUrl: './work-list.component.html'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];
  worklistDisplayDate = new Date();

  constructor(private patientService: PatientService, private dialog: MatDialog, private router: Router) { }

  ngOnInit(): void {
    this.loadWorkList();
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

  // Section for note's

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
    this.router.navigate(['/patient-brief', item.identifier]);
  }

}