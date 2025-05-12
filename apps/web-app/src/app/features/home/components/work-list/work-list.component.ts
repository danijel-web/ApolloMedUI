import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module'; 

@Component({
  selector: 'app-work-list',
  standalone: true,
  imports: [TranslateModule, SharedUiModule],
  templateUrl: './work-list.component.html'
})
export class WorkListComponent {

  workList = [
    {
      time: '09:00 AM',
      name: 'Juha Lahtinen – 240545-123Y',
      id: '240545-123Y',
      type: 'Remote Appointment'
    },
    {
      time: '09:45 AM',
      name: 'Kaarina Mäkinen – 210637-963A',
      id: '210637-963A',
      type: 'Remote Appointment'
    },
    {
      time: '10:30 AM',
      name: 'Antti Virtanen – 060526-741B',
      id: '060526-741B',
      type: 'Visit'
    },
    {
      time: '11:15 AM',
      name: 'Mari Hiltunen – 060526-741B',
      id: '060526-741B',
      type: 'Call'
    },
    {
      time: '01:00 PM',
      name: 'Petri Niemi – 060526-741B',
      id: '060526-741B',
      type: 'Consultation'
    },
    {
      time: '02:15 PM',
      name: 'Laura Leppänen – 151139-258J',
      id: '151139-258J',
      type: 'Remote Appointment'
    }
  ];
}
