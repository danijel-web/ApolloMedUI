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
    this.events = (data?.appointments ?? []).map(appt => {
      // Fix timezone issue by creating dates that work locally and internationally
      const visitDate = new Date(appt.visitDate);
      
      // Create a date at local midnight using manual construction
      const year = visitDate.getFullYear();
      const month = visitDate.getMonth();
      const day = visitDate.getDate();
      
      const startDate = new Date(year, month, day, 0, 0, 0, 0);
      const endDate = new Date(year, month, day, 1, 0, 0, 0); // 1 hour later
      
      return {
        start: startDate,
        end: endDate,
        title: appt.fullName || 'Appointment',
        meta: appt
      };
    });
    
    console.log('Calendar events initialized:', this.events);
  }

  // Navigate to previous month
  previousMonth(): void {
    const newDate = new Date(this.viewDate);
    newDate.setMonth(newDate.getMonth() - 1);
    this.viewDate = new Date(newDate);
    console.log('Navigated to previous month:', this.viewDate);
  }

  // Navigate to next month
  nextMonth(): void {
    const newDate = new Date(this.viewDate);
    newDate.setMonth(newDate.getMonth() + 1);
    this.viewDate = new Date(newDate);
    console.log('Navigated to next month:', this.viewDate);
  }

  // Get current month and year for display
  get currentMonthYear(): string {
    return this.viewDate.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  }

  // Close immediately on click and send the picked date back
  onDayClicked(day: CalendarMonthViewDay) {
    // Fix timezone issue by creating a clean date that works locally and internationally
    const year = day.date.getFullYear();
    const month = day.date.getMonth();
    const dayOfMonth = day.date.getDate();
    
    const selectedDate = new Date(year, month, dayOfMonth, 0, 0, 0, 0);
    this.dialogRef.close({ date: selectedDate });
  }
}
