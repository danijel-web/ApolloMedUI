import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { AppSelectComponent } from '../../shared/components/app-select/app-select.component';
import { AppDatePickerIconComponent } from '../../shared/components/app-date-picker-icon/app-date-picker-icon.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { WorkHistoryService } from '../../services/workHistory/workHistory.service';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
  imports: [CommonModule, FormsModule, TranslateModule, MatIconModule, AppSelectComponent, AppDatePickerIconComponent, MatProgressSpinnerModule, TopMenuComponent],
  providers: [WorkHistoryService],
  standalone: true
})
export class CalendarComponent implements OnInit {
  constructor(
    private workHistoryService: WorkHistoryService
    
  ) { 
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const yyyy = now.getFullYear();
    this.selectedDate = `${mm}/${dd}/${yyyy}`;
  }

  isLoading: boolean = true;
  error: string | null = null;

  userOptions: string[] = ['Alice', 'Bob', 'Smith'];
  user: string;
  selectedTab: number = 1;
  times: string[] = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM'];
  weekDays: string[] = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
  months = ["JANUARY", "FRBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];

  year: string = new Date().getFullYear() + "";
  month: string;
  startDay: string;
  endDay: string;

  workHistoryByWeek: any[] = [];
  workHistoryByMonth: any[] = [];
  workHistoryByYear: any[] = [];

  selectedEvent: any = null;
  timeLineHeight: number = 0;
  timeLineShow: boolean = false;
  screenWidth: number;
  private _selectedDate: string = '';

  get selectedDate(): string {
    return this._selectedDate;
  }



  ngOnInit(): void {
    this.screenWidth = window.innerWidth;

    this.loadWorkHistoryByWeek(this.user, this.year, this.month, this.startDay, this.endDay)
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  loadWorkHistoryByWeek(user: string, year: string, month: string, startDay: string, endDay: string) {
    this.isLoading = true;
    this.error = null;
    this.selectedEvent = null;
    this.timeLineShow = false; // Hide the timeline when data is reloaded

    this.workHistoryService.loadHistoryByWeek(user, year, month, startDay, endDay).subscribe({
      next: (data) => {
        this.workHistoryByWeek = data;
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error loading work history:', error);
        this.error = 'Failed to load work history data. Please try again later.';
        this.isLoading = false;
        this.timeLineShow = false;
      }
    });
  }

  loadWorkHistory() {
    this.loadWorkHistoryByWeek(this.user, this.year, this.month, this.startDay, this.endDay)

  }

  get clickHistory() {
    if(this.selectedEvent) {
      const [hourStr, minStr] = this.selectedEvent.startTime.split(':');
      const hour = parseInt(hourStr, 10);
      const min = parseInt(minStr, 10) || 0;
      var height = this.screenWidth > 1536 ? 202.49 :
      this.screenWidth > 1280 && this.screenWidth < 1536 ?179.52 :
      this.screenWidth > 1024 && this.screenWidth < 1280 ? 157.49 :
      this.screenWidth > 768 && this.screenWidth < 1024 ? 134.99 :
      this.screenWidth > 640 && this.screenWidth < 768 ? 116.99 :
      this.screenWidth < 640 ? 116.99 : 0;

      var delta = this.screenWidth > 1536 ? 220 :
      this.screenWidth > 1280 && this.screenWidth < 1536 ? 200 :
      this.screenWidth > 1024 && this.screenWidth < 1280 ? 180 :
      this.screenWidth > 768 && this.screenWidth < 1024 ? 160 :
      this.screenWidth > 640 && this.screenWidth < 768 ? 140 :
      this.screenWidth < 640 && this.screenWidth > 550 ? 140 :
      this.screenWidth < 550 ? 210 : 0;

      this.timeLineHeight = Math.round((hour - 8) * height + min / 60 * height + delta);
      this.timeLineShow = true;
      return this.timeLineHeight;
    } else {
      this.timeLineShow = false;
      return null;
    }
    
  }

  getTopFromStartTime(startTime: string): number {
    // Assumes startTime is in format 'HH:MM' or 'H:MM' (24-hour or 12-hour)
    if (!startTime) return 0;
    const [hourStr, minStr] = startTime.split(':');
    const hour = parseInt(hourStr, 10);
    const min = parseInt(minStr, 10) || 0;
    //  return 19 + 14 + (hour - 8) * (221 + 4) + min / 60 * 225 + 15;

    return this.screenWidth > 1536 ?  26 + 14 + (hour - 8) * (198.89 + 3.6) + min / 60 * 202.49 + 12.5 : 
    this.screenWidth > 1280 && this.screenWidth < 1536 ? 21.6 + 14 + (hour - 8) * (176.8 + 3.2) + min / 60 * 180 + 10 :
    this.screenWidth > 1024 && this.screenWidth < 1280 ? 17.28 + 14 + (hour - 8) * (154.69 + 2.8) + min / 60 * 157.49 + 7.5 :
    this.screenWidth > 768 && this.screenWidth < 1024 ? 12.96 + 14 + (hour - 8) * (132.59 + 2.4) + min / 60 * 134.99 + 6.25 :
    this.screenWidth > 640 && this.screenWidth < 768 ? 9.72 + 14 + (hour - 8) * (114.91 + 2.08) + min / 60 * 116.99 + 5.2 :
                              this.screenWidth < 640 ? 9.72 + 14 + (hour - 8) * (114.91 + 2.08) + min / 60 * 116.99 + 5.2 : 0;
  }

  getLeftFromDay(year: string, month: string, day: string): number {
    let monthIndex = this.months.indexOf(month);
    const date = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10));
    const dayOfWeek = date.getDay();
    return this.screenWidth > 1536 ? (dayOfWeek - 1) * 201.6 : 
    this.screenWidth > 1280 && this.screenWidth < 1536 ? (dayOfWeek - 1) * 179.2 : 
    this.screenWidth < 1280 && this.screenWidth > 1024 ? (dayOfWeek - 1) * 156.8 :
    this.screenWidth < 1024 && this.screenWidth > 768 ? (dayOfWeek - 1) * 134.4 :
    this.screenWidth < 768 && this.screenWidth > 640 ? (dayOfWeek - 1) * 116.47 :
    this.screenWidth < 640 ? (dayOfWeek - 1) * 116.47 : 0;
  }

  getTopFromEndTime(year: string, month: string, day: string, startTime: string, endTime: string): number {
    let monthIndex = this.months.indexOf(month);

    const start = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10),  parseInt(startTime.split(':')[0], 10), parseInt(startTime.split(':')[1], 10)).getTime();
    const end = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10), parseInt(endTime.split(':')[0], 10), parseInt(endTime.split(':')[1], 10)).getTime();


    // return (end - start) / 1000 / 60 / 60 * 221;
    return this.screenWidth > 1536 ? (end - start) / 1000 / 60 / 60 * 198.89 : 
    this.screenWidth > 1280 && this.screenWidth < 1536 ? (end - start) / 1000 / 60 / 60 * 176.8 : 
    this.screenWidth < 1280 && this.screenWidth > 1024 ? (end - start) / 1000 / 60 / 60 * 154.69 :
    this.screenWidth < 1024 && this.screenWidth > 768 ? (end - start) / 1000 / 60 / 60 * 132.59 :
    this.screenWidth < 768 && this.screenWidth > 640 ? (end - start) / 1000 / 60 / 60 * 114.91 :
    this.screenWidth < 640 ? (end - start) / 1000 / 60 / 60 * 114.91  : 0;
  }

  

  get responsiveClasses(): string {
    if (this.screenWidth < 550) {
      return 'flex-col gap-[var(--gap_8)] items-center';
    } else if (this.screenWidth < 870 && this.screenWidth >= 550) {
      return 'absolute right-[var(--right_40)] rop-[var(--top_40)] flex-col gap-[var(--gap_8)]';
    } else if (this.screenWidth < 1170 && this.screenWidth >= 870) {
      return 'gap-[var(--gap_20)] flex-row items-center absolute right-[var(--right_40)] rop-[var(--top_40)]';
    } else {
      return 'gap-[var(--gap_52)] flex-row items-center absolute right-[var(--right_40)] rop-[var(--top_40)]';
    }
  }

  // Get the Date object from the string
  get selectedDateObj(): Date | null {
    if (!this.selectedDate) return null;
    const d = new Date(this.selectedDate);
    return isNaN(d.getTime()) ? null : d;
  }

  get selectedMonth(): string {
    return this.selectedDateObj ?
      (this.selectedDateObj.toLocaleString('default', { month: 'long' })).toUpperCase() : '';
  }

  get weekStartDay(): number | null {
    if (!this.selectedDateObj) return null;
    const date = new Date(this.selectedDateObj);
    const day = date.getDay(); // 0: Sunday, 1: Monday, etc.
    const diff = date.getDate() - day + 1; // Start of week (monday)
    return new Date(date.setDate(diff)).getDate();
  }

  get weekEndDay(): number | null {
    if (!this.selectedDateObj) return null;
    const date = new Date(this.selectedDateObj);
    const day = date.getDay(); // 0: Sunday, 1: Monday, etc.
    const diff = date.getDate() + (6 - day); // End of week (Saturday)
    return new Date(date.setDate(diff)).getDate();
  }

  onDateChange(newDate: string) {
    this.selectedDate = newDate;
    if (this.selectedDateObj) {
      this.year = this.selectedDateObj.getFullYear() + '';
      this.month = this.selectedDateObj.toLocaleString('default', { month: 'long' });
      // Force evaluation of startDay and endDay
      this.startDay = this.weekStartDay + '';
      this.endDay = this.weekEndDay + '';
      // Now reload work history
      this.loadWorkHistoryByWeek(this.user, this.year, this.month, this.startDay, this.endDay);
    }
  }

  set selectedDate(val: string) {
    this._selectedDate = val;
    if (this.selectedDateObj) {
      this.year = this.selectedDateObj.getFullYear() + '';
      this.month = this.selectedDateObj.toLocaleString('default', { month: 'long' });
      this.startDay = this.weekStartDay + '';
      this.endDay = this.weekEndDay + '';
      this.loadWorkHistoryByWeek(this.user, this.year, this.month, this.startDay, this.endDay);
    }
  }

  goPreviousWeek() {
    if (!this.selectedDateObj) return;
    const newDate = new Date(this.selectedDateObj);
    newDate.setDate(newDate.getDate() - 7);
    const mm = String(newDate.getMonth() + 1).padStart(2, '0');
    const dd = String(newDate.getDate()).padStart(2, '0');
    const yyyy = newDate.getFullYear();
    this.selectedDate = `${mm}/${dd}/${yyyy}`; // This will trigger your setter or onDateChange logic
    this.timeLineShow = false;
  }

  goNextWeek() {
    if (!this.selectedDateObj) return;
    const newDate = new Date(this.selectedDateObj);
    newDate.setDate(newDate.getDate() + 7);
    const mm = String(newDate.getMonth() + 1).padStart(2, '0');
    const dd = String(newDate.getDate()).padStart(2, '0');
    const yyyy = newDate.getFullYear();
    this.selectedDate = `${mm}/${dd}/${yyyy}`; // This will trigger your setter or onDateChange logic
    this.timeLineShow = false;
  }
} 

