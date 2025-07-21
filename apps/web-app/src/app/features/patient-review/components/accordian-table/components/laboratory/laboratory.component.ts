import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from '../../../../../../shared/components/progress-bar/progress-bar.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [CommonModule, ProgressBarComponent, TranslateModule],
  templateUrl: './laboratory.component.html',
  styleUrls: ['./laboratory.component.css']
})
export class LaboratoryComponent {
  @Input() row: any;
} 