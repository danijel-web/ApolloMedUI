import { Component, Input } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent } from 'apps/web-app/src/app/shared/components/app-input/app-input.component';

@Component({
  selector: 'app-recent-patients',
  imports: [SharedUiModule, TranslateModule, AppInputComponent],
  templateUrl: './recent-patients.component.html',
  styleUrl: './recent-patients.component.css'

})
export class RecentPatientsComponent {

  patientData = [
    {name: '1 – 240545-23Y', test: 'Blood pressure measurement'},
    {name: '2 – 010132-44Y', test: 'Blood pressure measurement'},
    {name: '3 – 150242-56K', test: 'Blood pressure measurement'},
    {name: '4 – 300630-789P', test: 'Blood pressure measurement'},
    {name: '5 – 010141-321N', test: 'Blood pressure measurement'},
    {name: '6 – 240545-23Y', test: 'Blood pressure measurement'},
    {name: '7 – 010132-44Y', test: 'Blood pressure measurement'},
    {name: '8 – 150242-56K', test: 'Blood pressure measurement'},
    {name: '9 – 300630-789P', test: 'Blood pressure measurement'},
    {name: '10 – 010141-321N', test: 'Blood pressure measurement'},
    {name: '11 – 240545-23Y', test: 'Blood pressure measurement'},
    {name: '12 – 010132-44Y', test: 'Blood pressure measurement'},
    {name: '13 – 150242-56K', test: 'Blood pressure measurement'},
    {name:  '14 – 300630-789P', test: 'Blood pressure measurement'},
    {name:  '15 – 010141-321N', test: 'Blood pressure measurement'},
  ];

  searchPatient = '';

  get filteredPatientData() {
    const search = this.searchPatient.trim().toLowerCase();
    if (!search) return this.patientData;
    return this.patientData.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.test.toLowerCase().includes(search)
    );
  }
}
