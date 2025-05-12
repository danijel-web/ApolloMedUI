import { Component, Input } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-recent-patients',
  imports: [SharedUiModule, TranslateModule],
  templateUrl: './recent-patients.component.html'
})
export class RecentPatientsComponent {

  recentPatients = [
    'Olavi Virtanen – 240545-23Y',
    'Juhani Korhonen – 010132-44Y',
    'Riikka Mäkelä – 150242-56K',
    'Mikko Nieminen – 300630-789P',
    'Aino Salminen – 010141-321N'
  ];
}
