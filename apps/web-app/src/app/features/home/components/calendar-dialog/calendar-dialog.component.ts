import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import {
  CalendarDateFormatter,
  CalendarEvent,
  CalendarMonthViewDay,
  CalendarView
} from 'angular-calendar';
import { SharedCalendarModule } from '@shared/models/shared-calendar.module';
import { CustomDateFormatter } from '@shared/models/custom-date-formatter.provider';

@Component({
  selector: 'app-calendar-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, SharedCalendarModule],
  templateUrl: './calendar-dialog.component.html',
  styleUrl: './calendar-dialog.component.css',
  providers: [{ provide: CalendarDateFormatter, useClass: CustomDateFormatter }]
})
export class CalendarDialogComponent {
  viewDate: Date = new Date();
  view: CalendarView = CalendarView.Month;
  CalendarView = CalendarView;

  events: CalendarEvent[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { appointments: any[] },
    private dialogRef: MatDialogRef<CalendarDialogComponent>
  ) {
    this.events = (data?.appointments ?? []).map(appt => ({
      start: new Date(appt.visitDate),
      title: appt.fullName,
      meta: appt
    }));
  }

  // Close immediately on click and send the picked date back
  onDayClicked(day: CalendarMonthViewDay) {
    this.dialogRef.close({ date: day.date });
  }
}
