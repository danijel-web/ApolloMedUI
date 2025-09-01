import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-prescription-related-restrictions',
  standalone: true,
  imports: [CommonModule, FormsModule, MatProgressSpinnerModule, TranslateModule],
  templateUrl: './prescription-related-restrictions.component.html',
  styleUrls: ['./prescription-related-restrictions.component.css']
})
export class PrescriptionRelatedRestrictionsComponent {
  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  @Input() patient: any;
  medicationSubstitutionProhibited: boolean = false;
  prescriptionRenewalProhibited: boolean = false;
  doseDispensingProhibited: boolean = false;

  error: string | null = null;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientPrescriptionRelatedRestrictions(this.patient.id).subscribe({
      next: (data) => {
        console.log("prescription-related-restrictions-data", data);
        this.medicationSubstitutionProhibited = data.data[0]?.medicationSubstitutionProhibited;
        this.prescriptionRenewalProhibited = data.data[0]?.prescriptionRenewalProhibited;
        this.doseDispensingProhibited = data.data[0]?.doseDispensingProhibited;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading prescription-related restrictions information:', error);
        this.error = 'Failed to load prescription-related restrictions information. Please try again later.';
        this.isLoading = false;
      }
    });
  }
  
  save() {
    let prescriptionRelatedRestrictions = {
      patientId: this.patient.id,
      medicationSubstitutionProhibited: this.medicationSubstitutionProhibited,
      prescriptionRenewalProhibited: this.prescriptionRenewalProhibited,
      doseDispensingProhibited: this.doseDispensingProhibited,
      lastUpdated: new Date().toISOString()
    }

    this.patientService.savePatientPrescriptionRelatedRestrictions(prescriptionRelatedRestrictions).subscribe({
      next: (data) => {
        console.log("prescription-related-restrictions-data", data);
        this.notificationService.showSuccess('Prescription-related restrictions saved successfully');

      },
      error: (error) => {
        console.error('Error loading prescription-related restrictions information:', error);
        this.error = 'Failed to load prescription-related restrictions information. Please try again later.';
      }
    });
  }
} 