import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-close-event-modal',
  templateUrl: './close-event-modal.component.html',
  styleUrls: ['./close-event-modal.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatIconModule, FormsModule, MatIconModule]
})
export class CloseEventModalComponent {
  @Output() closeCloseEventModal = new EventEmitter<void>();
  @Output() confirmCloseEventModal = new EventEmitter<void>();

  showConfirmModal = false;

  data = {
    patientName: '123123',
    patientPersonalIdentificationCode: '123123',
    patientIdentificationMethod: '123123',
    patientAdditionalExplanationForIdentification: '123123',
    patientReasonForTreatment: '123123',
    patientActiveIngredient: '123123',
    purposeOfMedication: '123123',
    patientEntryMethod: '123123',
    dosageInstructions: '123123',
    packageSize: '123123',
    numberOfPackages: '123123',
    medicationStartDate: '123123',
    permanentMedicaion: '123123',
    iteration: '123123',
    expirationDate: '123123',
    messageToPharmacy: '123123',
    restrictionsAndScecialMarkings: '123123',
    patientPurposeOfMedication: '123123',
    patientDosageInstructions: '123123',
  }

  confirmCloseEvent() {
    this.confirmCloseEventModal.emit();
  }

  cancelCloseEvent() {
    this.closeCloseEventModal.emit();
  }


} 