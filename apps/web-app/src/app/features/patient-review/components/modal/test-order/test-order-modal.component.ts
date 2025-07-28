import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AppMultiSelectComponent } from '../../../../../shared/components/app-multi-select/app-multi-select.component';
@Component({
  selector: 'app-test-order-modal',
  templateUrl: './test-order-modal.component.html',
  styleUrls: [],
  standalone: true,
  imports: [
    MatIconModule,
    FormsModule,
    CommonModule,
    TranslateModule,
    AppMultiSelectComponent
  ]
})
export class TestOrderModalComponent {
  @Input() testOrderOptions: any[] = [];
  @Input() selectedTestOrder: string[] = [];
  @Output() selectedTestOrderChange = new EventEmitter<string[]>();
  @Output() close = new EventEmitter<void>();

  onSelectedChange(selected: string[]) {
    this.selectedTestOrderChange.emit(selected);
  }

  onClose() {
    this.close.emit();
  }
}
