import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-examination-treatment-kela',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule],
  templateUrl: './examination-treatment-kela.component.html',
  styleUrls: ['./examination-treatment-kela.component.css']
})
export class ExaminationTreatmentKelaComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
} 