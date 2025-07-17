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
  styleUrls: [],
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
    lastModifiedDate: string = '';
  
    routeOfAdministration: string = '';
    diagnosis: string = '';
    addAdditionalInformation: string = '';
    selectTimeRange: string = '';
    selectStartDate: string = '';
    
    // Add Medicine Modal Table Data
    medicineTableData = [
     { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 99, status: 'If necessary' }
    ];
  
    hoveredRowIndex: number | null = null;

    closeAddMedicineModal() {
        this.close.emit();
    }
}
