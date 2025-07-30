import { Component, OnInit, HostListener } from '@angular/core';
import { AppSelectComponent } from '../../shared/components/app-select/app-select.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { WorkHoursService } from '../../services/workHour/workHours.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';

@Component({
  selector: 'app-work-hours',
  templateUrl: './work-hours.component.html',
  styleUrls: ['./work-hours.component.css'],
  imports: [AppSelectComponent, FormsModule, CommonModule, TranslateModule, MatIconModule, MatProgressSpinnerModule, TopMenuComponent]
})
export class WorkHoursComponent implements OnInit {
  constructor(
    private workHoursService: WorkHoursService
  ) { }

  isLoading: boolean = false;
  error: string | null = null;

  userOptions = ['Alice', 'Bob', 'Charlie'];
  yearOptions = ['2020', '2021', '2022', '2023', '2024', '2025'];
  monthOptions = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  user: string;
  year: string;
  month: string;
  workHours: any;

  monthDays = [...Array(31).keys()].map(i => i + 1);
  times = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'];

  public screenWidth: number;


  setMonthDays() {
    this.loadWorkHours(this.user, this.year, this.month);

    if (this.month === 'February') {
      const yearNum = Number(this.year);
      const isLeap = (yearNum % 4 === 0 && (yearNum % 100 !== 0 || yearNum % 400 === 0));
      this.monthDays = isLeap ? [...Array(29).keys()].map(i => i + 1) : [...Array(28).keys()].map(i => i + 1);
    } else if (this.month === 'April' || this.month === 'June' || this.month === 'September' || this.month === 'November') {
      this.monthDays = [...Array(30).keys()].map(i => i + 1);
    } else {
      this.monthDays = [...Array(31).keys()].map(i => i + 1);
    }
  }

  ngOnInit(): void {
    this.setMonthDays();
    this.loadWorkHours(this.user, this.year, this.month);
    this.screenWidth = window.innerWidth;

    this.year = new Date().getFullYear() + "";
    this.month = this.monthOptions[new Date().getMonth()];
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  loadWorkHours(user: string, year: string, month: string) {
    this.isLoading = true;
    this.error = null;

    this.workHoursService.getWorkHours(user, year, month).subscribe({
      next: (data) => {
        this.workHours = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading work hours:', error);
        this.error = 'Failed to load work hours data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  isWorkHourActive(day: number, time: string): boolean {
    if(this.workHours.length === 0) return false;
    const dayObj = this.workHours.find((d: any) => d.day == day);
    if (!dayObj || !Array.isArray(dayObj.workHours)) return false;
    const hourObj = dayObj.workHours.find((h: any) => h.time == time);
    return !!(hourObj && hourObj.status == true);
  }
} 