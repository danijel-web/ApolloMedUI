import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-create-visit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, AppInputComponent, TranslateModule],
  templateUrl: './create-visit-note.component.html',
  styleUrls: ['./create-visit-note.component.css']
})
export class CreateVisitNoteComponent {
  
  @Input() patient: any;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() openAddMedicineModal = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();

  // For check icon toggling on action buttons
  takeSourceChecked: boolean = false;
  takeCertificateChecked: boolean = false;

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  toggleTakeSource() {
    this.takeSourceChecked = !this.takeSourceChecked;
  }

  toggleTakeCertificate() {
    this.takeCertificateChecked = !this.takeCertificateChecked;
  }

  // Add medicine modal event
  onAddMedicineClick() {
    this.openAddMedicineModal.emit();
  }

  // When any field changes, emit the new data:
  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
} 