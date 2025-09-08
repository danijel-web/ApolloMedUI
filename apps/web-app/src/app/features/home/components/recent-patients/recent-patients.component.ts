import { Component, Input, OnInit, HostListener } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent } from 'apps/web-app/src/app/shared/components/app-input/app-input.component';

@Component({
  selector: 'app-recent-patients',
  imports: [SharedUiModule, TranslateModule, AppInputComponent],
  templateUrl: './recent-patients.component.html',
  styleUrl: './recent-patients.component.css'

})
export class RecentPatientsComponent implements OnInit {

  screenWidth: number;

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

  @HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
}

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  searchPatient = '';

  get filteredPatientData() {
    const search = this.searchPatient.trim().toLowerCase();
    if (!search) return this.patientData;
    return this.patientData.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.test.toLowerCase().includes(search)
    );
  }

  get recentPatientsHeight(): string {
    if( this.screenWidth > 1536) {
      return 'calc(100vh - 545px)';
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return 'calc(100vh - 520px)';
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return 'calc(100vh - 495px)';
    } else if (this.screenWidth > 1000 && this.screenWidth < 1024) {
      return 'calc(100vh - 460px)';
    } else {
      return 'calc(100vh - 495px)';
    }
  }
}
