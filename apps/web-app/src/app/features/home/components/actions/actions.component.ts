import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';

@Component({
  selector: 'app-actions',
  imports: [TranslateModule, SharedUiModule],
  templateUrl: './actions.component.html'
})
export class ActionsComponent {

  actions = [
    { icon: 'assignment', label: 'REFERRAL' },
    { icon: 'science', label: 'LAB_ORDER' },
    { icon: 'description', label: 'CERTIFICATES' },
    { icon: 'receipt', label: 'PRESCRIPTION' },
    { icon: 'image', label: 'IMAGING' },
    { icon: 'medication', label: 'MEDICATION' }
  ];
}
