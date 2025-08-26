import { Component, Input } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-recent-patients',
  imports: [SharedUiModule, TranslateModule],
  templateUrl: './recent-patients.component.html',
  styleUrl: './recent-patients.component.css'

})
export class RecentPatientsComponent {

  recentPatients = [
    '1 – 240545-23Y',
    '2 – 010132-44Y',
    '3 – 150242-56K',
    '4 – 300630-789P',
    '5 – 010141-321N',
    '6 – 240545-23Y',
    '7 – 010132-44Y',
    '8 – 150242-56K',
    '9 – 300630-789P',
    '10 – 010141-321N',
    '11 – 240545-23Y',
    '12 – 010132-44Y',
    '13 – 150242-56K',
    '14 – 300630-789P',
    '15 – 010141-321N',
  ];
}
