import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';

@Component({
  selector: 'app-notes',
  imports: [TranslateModule, SharedUiModule],
  templateUrl: './notes.component.html'
})
export class NotesComponent {

  notes = [
    { title: 'Follow-up needed', content: 'Patient reported ongoing symptoms.' },
    { title: 'Lab Results Reviewed', content: 'Blood test values normal.' },
    { title: 'Referral Sent', content: 'Sent to neurology for evaluation.' }
  ];
}
