import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CalendarDateFormatter, CalendarEvent, CalendarView } from 'angular-calendar';
import {SharedCalendarModule} from "@shared/models/shared-calendar.module";
import { CustomDateFormatter } from '@shared/models/custom-date-formatter.provider';

@Component({
  selector: 'app-calendar-dialog',
  imports: [CommonModule, MatDialogModule, SharedCalendarModule],
  templateUrl: './calendar-dialog.component.html',
  styleUrl: './calendar-dialog.component.css',
  providers: [
    {
      provide: CalendarDateFormatter,
      useClass: CustomDateFormatter
    }
  ]
})
export class CalendarDialogComponent {

  viewDate: Date = new Date();
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;
  events: CalendarEvent[] = [];

  constructor(@Inject(MAT_DIALOG_DATA) public data: { appointments: any[] }) {
    this.events = data.appointments.map(appt => ({
      start: new Date(appt.visitDate),
      title: appt.fullName
    }));
  }


}
