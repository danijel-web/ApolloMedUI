import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppDatePickerComponent, AppAutocompleteSelectComponent, MatProgressSpinnerModule, TranslateModule],
  templateUrl: './create-prescription.component.html',
  styleUrls: ['./create-prescription.component.css']
})
export class CreatePrescriptionComponent implements OnInit {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() saveCreatePrescription = new EventEmitter<any>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Input() patient: any;
  @Input() practitionerId: string | null = null;


  patientGuid: string | null = null;
  patientName: string | null = null;
  practitionerName: string | null = null;

  patientId: string | null = null;
  eventId: string | null = null;

  loadingPatient = false;


  identificationMethodError = false;
  additionalExplanationError = false;
  activeIngredientError = false;
  purposeOfMedicationError = false;
  entryMethodError = false;
  dosageInstructionsError = false;
  packageSizeError = false;
  numberOfPackagesError = false;
  iterationError = false;
  medicationStartDateError = false;
  expirationDateError = false;
  messageToPharmacyError = false;
  reasonForTreatmentDescError = false;

  expirationDateErrorMessage = '';
  medicationStartDateErrorMessage = '';
  numberOfPackagesErrorMessage = '';

  saving = false; // Track saving state

  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private apiPatientService: ApiPatientService,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private appointmentService: AppointmentService
  ) { }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    this.loadPatientGuid();
    this.loadAppointmentDetails();
    
  }

  private loadAppointmentDetails(): void {
    if (!this.eventId) {
      return;
    }

    this.appointmentService.getAppointmentById(this.eventId).subscribe({
      next: (response) => {
        this.practitionerId = response.data?.practitionerId || response.data?.PractitionerId;
        this.practitionerName = response.data?.practitionerName || response.data?.PractitionerName;
      },
      error: (error) => {
        console.error('Error loading appointment data:', error);
        this.toastr.error('Failed to load appointment data');
      }
    });
  }

  private loadPatientGuid(): void {
    if (!this.patientId) {
      return;
    }

    this.loadingPatient = true;
    this.apiPatientService.getPatientByPatientId(this.patientId).subscribe({
      next: (response) => {
        this.patientGuid = response.data?.id || response.data?.Id;
        this.patientName = response.data?.fullName || response.data?.FullName;
        
        // Auto-fill the form fields
        this.data.name = this.patientName;
        this.data.personalId = this.patientId;
        
        this.loadingPatient = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.loadingPatient = false;
        this.toastr.error('Failed to load patient data');
      }
    });
  }



  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit(this.data);
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  isValidNumber(input: string) {
    const num = Number(input);
    return !isNaN(num) && num >= 1 && num <= 99;
  }

  private showSuccessMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
    const title = this.translationService['translate'].instant('SUCCESS');
    this.toastr.success(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  private showWarningMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_AS_DRAFT!');
    const title = this.translationService['translate'].instant('WARNING');
    this.toastr.warning(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  private showErrorMessage(error: any) {
    const message = this.translationService['translate'].instant('FAILED_TO_SAVE_DATA!');
    const title = this.translationService['translate'].instant('ERROR');
    this.toastr.error(message, title, {
      timeOut: 5000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  onSave() {
    this.identificationMethodError = !this.data.identificationMethod || this.data.identificationMethod.toString().trim() === '';
    this.additionalExplanationError = !this.data.additionalExplanation || this.data.additionalExplanation.toString().trim() === '';
    this.activeIngredientError = !this.data.activeIngredient || this.data.activeIngredient.toString().trim() === '';
    this.purposeOfMedicationError = !this.data.purposeOfMedication || this.data.purposeOfMedication.toString().trim() === '';
    this.entryMethodError = !this.data.entryMethod || this.data.entryMethod.toString().trim() === '';
    this.dosageInstructionsError = !this.data.dosageInstructions || this.data.dosageInstructions.toString().trim() === '';
    this.packageSizeError = !this.data.packageSize || this.data.packageSize.toString().trim() === '';
    
    if (!this.data.numberOfPackages) {
      this.numberOfPackagesError = true;
      this.numberOfPackagesErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidNumber(this.data.numberOfPackages)) {
      this.numberOfPackagesError = true;
      this.numberOfPackagesErrorMessage = 'INVALID_INPUT';
    } else {
      this.numberOfPackagesError = false;
      this.numberOfPackagesErrorMessage = '';
    }

    this.iterationError = !this.data.iteration || this.data.iteration.toString().trim() === '';
    
    if (!this.data.medicationStartDate) {
      this.medicationStartDateError = true;
      this.medicationStartDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.medicationStartDate)) {
      this.medicationStartDateError = true;
      this.medicationStartDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.medicationStartDateError = false;
      this.medicationStartDateErrorMessage = '';
    }

    if (!this.data.expirationDate) {
      this.expirationDateError = true;
      this.expirationDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.expirationDate)) {
      this.expirationDateError = true;
      this.expirationDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.expirationDateError = false;
      this.expirationDateErrorMessage = '';
    }

    this.messageToPharmacyError = !this.data.messageToPharmacy || this.data.messageToPharmacy.toString().trim() === '';
    this.reasonForTreatmentDescError = this.data.reasonForTreatment === 'other' && (!this.data.reasonForTreatmentDesc || this.data.reasonForTreatmentDesc.toString().trim() === '');

    if (
      this.identificationMethodError ||
      this.additionalExplanationError ||
      this.activeIngredientError ||
      this.purposeOfMedicationError ||
      this.entryMethodError ||
      this.dosageInstructionsError ||
      this.packageSizeError ||
      this.numberOfPackagesError ||
      this.iterationError ||
      this.medicationStartDateError ||
      this.expirationDateError ||
      this.messageToPharmacyError ||
      this.reasonForTreatmentDescError
    ) {
      return;
    }

    this.saving = true;
    const isUpdate = !!this.data.id;
    
    var tempData = {
      id: this.data.id || '00000000-0000-0000-0000-000000000000', // Use empty GUID for create
      prescriptionNumber: "string",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      appointmentId: this.eventId || this.patient?.appointmentId,
      patientName: this.patientName || this.patient?.fullName || this.patient?.FullName,
      patientPersonalId: this.patientId,
      identificationMethod: this.data.identificationMethod,
      additionalExplanation: this.data.additionalExplanation,
      reasonForTreatment: this.data.reasonForTreatment,
      otherReasonText: this.data.reasonForTreatmentDesc,
      activeIngredient: this.data.activeIngredient,
      purposeOfMedication: this.data.purposeOfMedication,
      entryMethod: this.data.entryMethod,
      dosageInstructions: this.data.dosageInstructions,
      packageSize:this.data.packageSize,
      numberOfPackages: this.data.numberOfPackages,
      isPermanentMedication: this.data.permanentMedication,
      iteration: this.data.iteration,
      expirationDate: new Date(this.data.expirationDate).toISOString(),
      medicationSubstitutionProhibition: this.data.medicationSubstitutionProhibition,
      renewalProhibited: this.data.renewProhibited,
      doseDispensing: this.data.doseDispending,
      forPurchaseAbroad: this.data.forPurchaseAbroad,
      medicationUnderCommunicableDiseasesLaw: this.data.medicationUnderCommunicableDiseasesLaw,
      messageToPharmacy: this.data.messageToPharmacy,
      status: "string"
    }

    this.patientService.savePatientPrescription(tempData).subscribe({
      next: (data) => {
        this.saving = false;
        const message = isUpdate 
          ? this.translationService['translate'].instant('PRESCRIPTION_UPDATED_SUCCESSFULLY') 
          : this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
        const title = this.translationService['translate'].instant('SUCCESS');
        this.toastr.success(message, title, {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.closeSidebar.emit();  
      },
      error: (error) => {
        this.saving = false;
        console.error('Error saving prescription data:', error);
        this.showErrorMessage(error);
      }
    });
  }
} 