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

  // Default values for textareas
  private defaultValues: { [key: string]: string } = {
    reasonForVisit: 'Chest pain and shortness of breath',
    medicalHistory: 'The patient is a 56-year-old man with a history of hypertension and hyperkolesterolemia. He has smoked for 20 years, quit 5 years age. No previous heart disease.',
    currentStatus: 'The patient complains of a squeezing chest pain that radiates to the left arm. The pain has occurred with exertion for the past week. Breathing is slightly shallow, but there is no obvious shortness of breath.',
    plan: 'The patient is sent for an emergency cardiogram and blood tests(troponins). Follow-up in the ward and, if necessary, an echocardiogram. ASA and nitroglycerin are prescribed.',
    action: 'Troponin-T'
  };

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onTextareaFocus(field: string) {
    if (this.data && (this.data[field] === undefined || this.data[field] === '')) {
      this.data[field] = this.defaultValues[field] || '';
      this.onFieldChange(); // emit change if needed
    }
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