import { Component, Input, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { WorkListItem } from '@shared/models/WorkListItem.model';

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [TranslateModule, SharedUiModule],
  templateUrl: './work-list.component.html'
})
export class WorkListComponent implements OnInit {
  workList: WorkListItem[] = [];

  constructor(private patientService: PatientService) { }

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
}
