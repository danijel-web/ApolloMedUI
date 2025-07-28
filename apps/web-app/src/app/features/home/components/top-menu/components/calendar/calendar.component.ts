import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { AppSelectComponent } from '../../../../../../shared/components/app-select/app-select.component';
import { AppDatePickerIconComponent } from '../../../../../../shared/components/app-date-picker-icon/app-date-picker-icon.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { WorkHistoryService } from '../../../../../../services/workHistory/workHistory.service';

@Component({
  selector: 'app-calendar',
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.css'],
  imports: [CommonModule, FormsModule, TranslateModule, MatIconModule, AppSelectComponent, AppDatePickerIconComponent, MatProgressSpinnerModule],
  providers: [WorkHistoryService],
  standalone: true
})
export class CalendarComponent implements OnInit {
  constructor(
    private workHistoryService: WorkHistoryService
  ) { }

  isLoading: boolean = false;
  error: string | null = null;

  userOptions: string[] = ['Alice', 'Bob', 'Smith'];
  user: string = 'Alice';
  selectedTab: number = 1;
  times: string[] = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM', '6 PM', '7 PM', '8 PM'];
  weekDays: string[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  year: string = '2025';
  month: string = 'November';
  startDay: string = '18';
  endDay: string = '24';

  workHistoryByWeek: any[] = [];
  workHistoryByMonth: any[] = [];
  workHistoryByYear: any[] = [];

  selectedEvent: any = null;
  timeLineHeight: number = 0;
  timeLineShow: boolean = false;
  screenWidth: number;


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

    this.workHistoryService.loadHistoryByWeek(user, year, month, startDay, endDay).subscribe({
      next: (data) => {
        this.workHistoryByWeek = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading work history:', error);
        this.error = 'Failed to load work history data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  loadWorkHistory() {
    this.loadWorkHistoryByWeek(this.user, this.year, this.month, this.startDay, this.endDay)

  }

  getTopFromStartTime(startTime: string): number {
    // Assumes startTime is in format 'HH:MM' or 'H:MM' (24-hour or 12-hour)
    if (!startTime) return 0;
    const [hourStr, minStr] = startTime.split(':');
    const hour = parseInt(hourStr, 10);
    const min = parseInt(minStr, 10) || 0;
    return 26 + 14 + (hour - 8) * (221 + 4) + min / 60 * 225 + 15;
  }

  getLeftFromDay(year: string, month: string, day: string): number {
    let monthIndex = this.months.indexOf(month);
    const date = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10));
    const dayOfWeek = date.getDay();
    return (dayOfWeek - 1) * 224;
  }

  getTopFromEndTime(year: string, month: string, day: string, startTime: string, endTime: string): number {
    let monthIndex = this.months.indexOf(month);

    const start = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10),  parseInt(startTime.split(':')[0], 10), parseInt(startTime.split(':')[1], 10)).getTime();
    const end = new Date(parseInt(year, 10), monthIndex, parseInt(day, 10), parseInt(endTime.split(':')[0], 10), parseInt(endTime.split(':')[1], 10)).getTime();


    return (end - start) / 1000 / 60 / 60 * 221;
  }

  get clickHistory() {
    const [hourStr, minStr] = this.selectedEvent.startTime.split(':');
    const hour = parseInt(hourStr, 10);
    const min = parseInt(minStr, 10) || 0;
    this.timeLineHeight = Math.round((hour - 8) * 225 + min / 60 * 225 + 245);
    this.timeLineShow = true;
    return this.timeLineHeight;
  }

  get responsiveClasses(): string {
    if (this.screenWidth < 550) {
      return 'flex-col gap-2 items-center';
    } else if (this.screenWidth < 870 && this.screenWidth >= 550) {
      return 'absolute right-10 top-10 flex-col gap-2';
    } else if (this.screenWidth < 1170 && this.screenWidth >= 870) {
      return 'gap-5 flex-row items-center absolute right-10 top-10';
    } else {
      return 'gap-13 flex-row items-center absolute right-10 top-10';
    }
  }
} 

