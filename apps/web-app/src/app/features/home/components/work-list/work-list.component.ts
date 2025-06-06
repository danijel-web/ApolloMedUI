import { Component, Input, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { WorkListItem } from '@shared/models/WorkListItem.model';
import { CalendarDialogComponent } from '../calendar-dialog/calendar-dialog.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [TranslateModule, SharedUiModule],
  templateUrl: './work-list.component.html'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];

  constructor(private patientService: PatientService, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.loadWorkList();
  }

  loadWorkList(offset: number = 0) {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + offset);

    this.patientService.getWorkList(targetDate.toISOString()).subscribe({
      next: (res) => {
        this.workList = res.data;
      },
      error: (err) => {
        console.error('Failed to load work list', err);
      }
    });
  }


  openCalendar() {
    const today = new Date().toISOString();
    this.patientService.getMonthlyVisitEvents(today).subscribe(res => {
      this.dialog.open(CalendarDialogComponent, {
        data: { appointments: res.data },
        width: '800px',
      });
    });
  }


}
