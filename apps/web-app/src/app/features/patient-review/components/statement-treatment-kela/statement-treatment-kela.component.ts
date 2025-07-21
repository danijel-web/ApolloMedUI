import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-statement-treatment-kela',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule],
  templateUrl: './statement-treatment-kela.component.html',
  styleUrls: ['./statement-treatment-kela.component.css']
})
export class StatementTreatmentKelaComponent {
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