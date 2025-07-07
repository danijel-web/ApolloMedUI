import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-create-visit-text',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, AppInputComponent, TranslateModule],
  templateUrl: './create-visit-text.component.html',
  styleUrls: ['./create-visit-text.component.css']
})
export class CreateVisitTextComponent {
  @Input() patient: any;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() openAddMedicineModal = new EventEmitter<void>();

  // Checkbox states and labels
  visitText = false;
  interimAssessment = false;
  finalStatement = false;
  remoteReception = false;
  careCall = false;
  consultationRequest = false;
  consultationResponse = false;

  reasonForVisit = '';
  previousInformation = '';
  currentStatus = '';
  plan = '';
  diagnosis = '';
  procedures = '';

  // For check icon toggling on action buttons
  takeSourceChecked = false;
  takeCertificateChecked = false;

  // Default values for textareas
  private defaultValues: { [key: string]: string } = {
    reasonForVisit: 'Chest pain and shortness of breath',
    previousInformation: 'The patient is a 56-year-old man with a history of hypertension and hyperkolesterolemia. He has smoked for 20 years, quit 5 years age. No previous heart disease.',
    currentStatus: 'The patient complains of a squeezing chest pain that radiates to the left arm. The pain has occurred with exertion for the past week. Breathing is slightly shallow, but there is no obvious shortness of breath.',
    plan: 'The patient is sent for an emergency cardiogram and blood tests(troponins). Follow-up in the ward and, if necessary, an echocardiogram. ASA and nitroglycerin are prescribed.',
    action: 'Troponin-T'
  };

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onTextareaFocus(field: string) {
    if (this[field] === '') {
      this[field] = this.defaultValues[field] || '';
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
} 