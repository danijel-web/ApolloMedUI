import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from '../../../../../../shared/components/progress-bar/progress-bar.component';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [CommonModule, ProgressBarComponent, TranslateModule, SharedUiModule],
  templateUrl: './laboratory.component.html',
  styleUrls: ['./laboratory.component.css']
})
export class LaboratoryComponent {
  @Input() row: any;
  hoveredIndex: number | null = null;
} 