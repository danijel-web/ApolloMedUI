import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppDatePickerComponent } from '../../../../../shared/components/app-date-picker/app-date-picker.component';
import { ProgressBarComponent } from '../../../../../shared/components/progress-bar/progress-bar.component';

@Component({
  selector: 'app-add-medication-list-modal',
  templateUrl: './add-medication-list-modal.component.html',
  styleUrls: ['./add-medication-list-modal.component.css'],
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    TranslateModule,
    AppInputComponent,
    AppDatePickerComponent,
    ProgressBarComponent,
  ]
})
export class AddMedicationListModalComponent {
    @Output() close = new EventEmitter<void>();

    medicationGroup_all: boolean = false;
    medicationGroup_antibiotics: boolean = false;
    medicationGroup_heartMedicines: boolean = false;
    medicationGroup_farmacaFennia: boolean = false;
  
    selfPrescribed_all: boolean = false;
    selfPrescribed_selfDetermined: boolean = false;
    selfPrescribed_confirmedByDoctor: boolean = false;
    selfPrescribed_awaitingRevision: boolean = false;
    selfPrescribed_discontinuedByPatient: boolean = false;
  
    duration_all: boolean = false;
    duration_brief: boolean = false;
    duration_prolonged: boolean = false;
    duration_temporary: boolean = false;
    duration_continuous: boolean = false;
  
    routeOfAdministration_orally: boolean = false;
    routeOfAdministration_injection: boolean = false;
    routeOfAdministration_locally: boolean = false;
    routeOfAdministration_inhaling: boolean = false;
    routeOfAdministration_familyBusiness: boolean = false;
    routeOfAdministration_skinSurgery: boolean = false;
  
    lastModified_all: boolean = false;
    lastModified_lastWeek: boolean = false;
    lastModified_lastMonth: boolean = false;
    lastModified_last3Months: boolean = false;
    lastModified_lastYear: boolean = false;
    lastModified_customInterval: boolean = false;
    lastModifiedDate: string = new Date().toISOString().split('T')[0];
  
    routeOfAdministration: string = '';
    diagnosis: string = '';
    addAdditionalInformation: string = '';
    selectTimeRange: string = new Date().toISOString().split('T')[0];
    selectStartDate: string = new Date().toISOString().split('T')[0];

    routeOfAdministrationError: boolean = false;
    diagnosisError: boolean = false;
    addAdditionalInformationError: boolean = false;
    selectTimeRangeError: boolean = false;
    selectStartDateError: boolean = false;
    lastModifiedDateError: boolean = false;

    lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
    selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
    selectStartDateErrorMessage = 'VALUE_IS_REQUIRED';
    
    // Add Medicine Modal Table Data
    medicineTableData = [
     { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 99, status: 'If necessary' }
    ];
  
    hoveredRowIndex: number | null = null;

    closeAddMedicineModal() {
        this.close.emit();
    }

    isValidDate(input: string) {
      const date = new Date(input);
      return !isNaN(date.getTime());
    }

    onSaveClick() {
      this.routeOfAdministrationError = !this.routeOfAdministration || this.routeOfAdministration.trim() === '';
      this.diagnosisError = !this.diagnosis || this.diagnosis.trim() === '';
      this.addAdditionalInformationError = !this.addAdditionalInformation || this.addAdditionalInformation.trim() === '';

      if (!this.lastModifiedDate) {
        this.lastModifiedDateError = true;
        this.lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
      } else if (!this.isValidDate(this.lastModifiedDate)) {
        this.lastModifiedDateError = true;
        this.lastModifiedDateErrorMessage = 'INVALID_INPUT';
      } else {
        this.lastModifiedDateError = false;
        this.lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
      }
  
      if (!this.selectStartDate) {
        this.selectStartDateError = true;
        this.selectStartDateErrorMessage = 'VALUE_IS_REQUIRED';
      } else if (!this.isValidDate(this.selectStartDate)) {
        this.selectStartDateError = true;
        this.selectStartDateErrorMessage = 'INVALID_INPUT';
      } else {
        this.selectStartDateError = false;
        this.selectStartDateErrorMessage = 'VALUE_IS_REQUIRED';
      }
      
      if (!this.selectTimeRange) {
        this.selectTimeRangeError = true;
        this.selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
      } else if (!this.isValidDate(this.selectTimeRange)) {
        this.selectTimeRangeError = true;
        this.selectTimeRangeErrorMessage = 'INVALID_INPUT';
      } else {
        this.selectTimeRangeError = false;
        this.selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
      }

      if (
        this.lastModifiedDateError ||
        this.routeOfAdministrationError ||
        this.diagnosisError ||
        this.addAdditionalInformationError ||
        this.selectTimeRangeError ||
        this.selectStartDateError
      ) {
        return;
      }
      console.log('onSaveClick');
  }
}
