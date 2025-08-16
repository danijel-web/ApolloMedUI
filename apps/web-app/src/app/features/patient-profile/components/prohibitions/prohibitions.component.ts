import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-prohibitions',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, MatProgressSpinnerModule, TranslateModule],
  templateUrl: './prohibitions.component.html',
  styleUrls: ['./prohibitions.component.css']
})
export class ProhibitionsComponent {
  @Input() patient: any;
  prohibitDisclosureToOtherUnits: boolean = false;
  refusesCertainTreatments: boolean = false;
  treatmentRefusalDetails: string = '';
  prohibitAddressSharing: boolean = false;

  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  error: string | null = null;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientProhibitions(this.patient.id).subscribe({
      next: (data) => {
        console.log("prohibitions-data", data);
        this.prohibitDisclosureToOtherUnits = data.data[0]?.prohibitDisclosureToOtherUnits;
        this.refusesCertainTreatments = data.data[0]?.refusesCertainTreatments;
        this.treatmentRefusalDetails = data.data[0]?.treatmentRefusalDetails;
        this.prohibitAddressSharing = data.data[0]?.prohibitAddressSharing;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading prohibitions information:', error);
        this.error = 'Failed to load prohibitions information. Please try again later.';
        this.isLoading = false;
      }
    });
  }
  
  save() {
    let prohibitions = {
      patientId: this.patient.id,
      prohibitDisclosureToOtherUnits: this.prohibitDisclosureToOtherUnits,
      refusesCertainTreatments: this.refusesCertainTreatments,
      treatmentRefusalDetails: this.treatmentRefusalDetails,
      prohibitAddressSharing: this.prohibitAddressSharing,
      lastUpdated: new Date().toISOString()
    }

    this.patientService.savePatientProhibitions(prohibitions).subscribe({
      next: (data) => {
        console.log("prohibitions-data", data);
        this.notificationService.showSuccess('Prohibitions saved successfully');

      },
      error: (error) => {
        console.error('Error loading prohibitions information:', error);
        this.error = 'Failed to load prohibitions information. Please try again later.';
      }
    });
  }
} 
