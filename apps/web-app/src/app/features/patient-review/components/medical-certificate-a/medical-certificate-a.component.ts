import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
@Component({
  selector: 'app-medical-certificate-a',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppDatePickerComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-a.component.html',
  styleUrls: ['./medical-certificate-a.component.css'],
})
export class MedicalCertificateAComponent {
  @Input() data: any;
  @Input() patient: any;
  @Input() practitionerId: string | null = null;
  @Output() dataChange = new EventEmitter<any>();
  @Output() closeSidebar = new EventEmitter<void>();

  patientId: string | null = null;
  eventId: string | null = null;
  practitionerName: string | null = null;

  @HostListener('window:resize', ['$event'])

  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  phoneNumberPattern = /^\+?[0-9]{7,15}$/;

  // Error state for required fields
  delayedDisplayError = false;
  currentJobRoleError = false;
  occupationError = false;
  primaryEmployerError = false;
  mainIllnessInjuryError = false;
  startAbsenceFromWorkError = false;
  endAbsenceFromWorkError = false;
  startQuarantineError = false;
  endQuarantineError = false;
  startIsolationError = false;
  endIsolationError = false;
  startUnableToWorkError = false;
  endUnableToWorkError = false;
  dateWhenTheDoctorDiagnosedError = false;
  partTimeWork_40_60Error = false;
  rehabilitationNeedError = false;
  additionalInformationError = false;
  placeError = false;
  telephoneNumberError = false;

  startAbsenceFromWorkErrorMessage = '';
  endAbsenceFromWorkErrorMessage = '';
  startQuarantineErrorMessage = '';
  endQuarantineErrorMessage = '';
  startIsolationErrorMessage = '';
  endIsolationErrorMessage = '';
  startUnableToWorkErrorMessage = '';
  endUnableToWorkErrorMessage = '';
  dateWhenTheDoctorDiagnosedErrorMessage = '';
  telephoneNumberErrorMessage = '';

  patientGuid: string | null = null;
  patientName: string | null = null;
  loadingPatient = false;

  screenWidth: number;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private appointmentService: AppointmentService,
    private apiPatientService: ApiPatientService
  ) { }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    this.loadAppointmentDetails();
    this.loadPatientGuid();
  }

  private loadPatientGuid(): void {
    if (!this.patientId) {
      console.warn('No patientId available to load patient GUID');
      return;
    }

    this.loadingPatient = true;
    this.apiPatientService.getPatientByPatientId(this.patientId).subscribe({
      next: (response) => {
        console.log('Patient data loaded:', response);
        this.patientGuid = response.data?.id || response.data?.Id;
        this.patientName = response.data?.fullName || response.data?.FullName;
        this.loadingPatient = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.loadingPatient = false;
        this.toastr.error('Failed to load patient data');
      }
    });
  }

  private loadAppointmentDetails(): void {
    if (!this.eventId) {
      console.warn('No appointmentId available to load appointment details');
      return;
    }

    this.appointmentService.getAppointmentById(this.eventId).subscribe({
      next: (response) => {
        console.log('Appointment data loaded:', response);
        this.practitionerId = response.data?.practitionerId || response.data?.PractitionerId;
        this.practitionerName = response.data?.practitionerName || response.data?.PractitionerName;
      },
      error: (error) => {
        console.error('Error loading appointment data:', error);
        this.toastr.error('Failed to load appointment data');
      }
    });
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

  onSaveClick() {
    this.delayedDisplayError = !this.data.delayedDisplay;
    this.currentJobRoleError = !this.data.currentJobRole || this.data.currentJobRole.trim() === '';
    this.occupationError = !this.data.occupation || this.data.occupation.trim() === '';
    this.primaryEmployerError = !this.data.primaryEmployer || this.data.primaryEmployer.trim() === '';
    this.mainIllnessInjuryError = !this.data.mainIllnessInjury;
    if (!this.data.startAbsenceFromWork) {
      this.startAbsenceFromWorkError = true;
      this.startAbsenceFromWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startAbsenceFromWork)) {
      this.startAbsenceFromWorkError = true;
      this.startAbsenceFromWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.startAbsenceFromWorkError = false;
      this.startAbsenceFromWorkErrorMessage = '';
    }

    if (!this.data.endAbsenceFromWork) {
      this.endAbsenceFromWorkError = true;
      this.endAbsenceFromWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endAbsenceFromWork)) {
      this.endAbsenceFromWorkError = true;
      this.endAbsenceFromWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.endAbsenceFromWorkError = false;
      this.endAbsenceFromWorkErrorMessage = '';
    }

    if (!this.data.startQuarantine) {
      this.startQuarantineError = true;
      this.startQuarantineErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startQuarantine)) {
      this.startQuarantineError = true;
      this.startQuarantineErrorMessage = 'INVALID_INPUT';
    } else {
      this.startQuarantineError = false;
      this.startQuarantineErrorMessage = '';
    }

    if (!this.data.endQuarantine) { 
      this.endQuarantineError = true;
      this.endQuarantineErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endQuarantine)) {
      this.endQuarantineError = true;
      this.endQuarantineErrorMessage = 'INVALID_INPUT';
    } else {
      this.endQuarantineError = false;
      this.endQuarantineErrorMessage = '';
    }

    if (!this.data.startIsolation) {  
      this.startIsolationError = true;
      this.startIsolationErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startIsolation)) {
      this.startIsolationError = true;
      this.startIsolationErrorMessage = 'INVALID_INPUT';
    } else {
      this.startIsolationError = false;
      this.startIsolationErrorMessage = '';
    }

    if (!this.data.endIsolation) {
      this.endIsolationError = true;
      this.endIsolationErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endIsolation)) {
      this.endIsolationError = true;
      this.endIsolationErrorMessage = 'INVALID_INPUT';
    } else {
      this.endIsolationError = false;
      this.endIsolationErrorMessage = '';
    }

    if (!this.data.startUnableToWork) { 
      this.startUnableToWorkError = true;
      this.startUnableToWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startUnableToWork)) {
      this.startUnableToWorkError = true;
      this.startUnableToWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.startUnableToWorkError = false;
      this.startUnableToWorkErrorMessage = '';
    }

    if (!this.data.endUnableToWork) { 
      this.endUnableToWorkError = true;
      this.endUnableToWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endUnableToWork)) {
      this.endUnableToWorkError = true;
      this.endUnableToWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.endUnableToWorkError = false;
      this.endUnableToWorkErrorMessage = '';
    }

    if (!this.data.dateWhenTheDoctorDiagnosed) {
      this.dateWhenTheDoctorDiagnosedError = true;
      this.dateWhenTheDoctorDiagnosedErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.dateWhenTheDoctorDiagnosed)) {
      this.dateWhenTheDoctorDiagnosedError = true;
      this.dateWhenTheDoctorDiagnosedErrorMessage = 'INVALID_INPUT';
    } else {
      this.dateWhenTheDoctorDiagnosedError = false;
      this.dateWhenTheDoctorDiagnosedErrorMessage = '';
    }

    this.partTimeWork_40_60Error = !this.data.partTimeWork_40_60 || this.data.partTimeWork_40_60.trim() === '';
    this.rehabilitationNeedError = !this.data.rehabilitationNeed;
    this.additionalInformationError = !this.data.additionalInformation || this.data.additionalInformation.trim() === '';
    this.placeError = !this.data.place || this.data.place.trim() === '';

    if (!this.data.telephoneNumber) {
      this.telephoneNumberError = true;
      this.telephoneNumberErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.telephoneNumber)) {
      this.telephoneNumberError = true;
      this.telephoneNumberErrorMessage = 'INVALID_INPUT';
    } else {
      this.telephoneNumberError = false;
      this.telephoneNumberErrorMessage = '';
    } 

    if (
      this.delayedDisplayError ||
      this.currentJobRoleError ||
      this.occupationError ||
      this.primaryEmployerError ||
      this.mainIllnessInjuryError ||
      this.startAbsenceFromWorkError ||
      this.endAbsenceFromWorkError ||
      this.startQuarantineError ||
      this.endQuarantineError ||
      this.startIsolationError ||
      this.endIsolationError ||
      this.startUnableToWorkError ||
      this.endUnableToWorkError ||
      this.dateWhenTheDoctorDiagnosedError ||
      this.partTimeWork_40_60Error ||
      this.rehabilitationNeedError ||
      this.additionalInformationError ||
      this.placeError ||
      this.telephoneNumberError
    ) {
      return;
    }
    var tempData = {
      certificateNumber: "string",
      certificateType: "Medical Certificate A",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      appointmentId: this.eventId || this.patient?.appointmentId,
      workplaceId: "ece8f454-689a-05b7-8879-a05f2fff0f92",
      workplaceName: this.data.placeOfBusiness || "string",
      patientPersonalIdentificationCode: this.patient.patientId,
      patientFullName: this.patient.fullName || this.patient.FullName,
      delayDisplayToPatient: true,
      delayUntil: "1960-07-16T02:18:39.385Z",
      delayReason: "string",
      purposeSicknessAllowance: this.data.sicknessAllowance,
      purposePartialSicknessAllowance: this.data.partialSicknessAllowance,
      purposeOccupationalHealthContinueWork: this.data.occupationalHealth,
      purposeInfectiousDiseaseAllowance: this.data.infectionDiseaseAllowance,
      purposeDonationAllowance: this.data.donationAllowance,
      purposeOther: this.data.otherSpecify,
      purposeOtherText: "string",
      currentJobRole: this.data.currentJobRole,
      occupation: this.data.occupation,
      primaryEmployer: this.data.primaryEmployer,
      mainDiagnosisCode: "string",
      mainDiagnosisText: "string",
      caseInvolvesWorkAccident: this.data.workAccident,
      caseInvolvesTrafficAccident: this.data.trafficAccident,
      caseInvolvesLeisureAccident: this.data.leisureAccident,
      caseInvolvesOtherAccident: this.data.otherAccident,
      caseInvolvesSuspectedOccupationalDisease: this.data.suspectedOccupationalDisease,
      caseInvolvesOrganOrTissueDonation: this.data.organOrTissueDonation,
      infectiousAbsenceFromWorkStart: new Date(this.data.startAbsenceFromWork).toISOString(),
      infectiousAbsenceFromWorkEnd: new Date(this.data.endAbsenceFromWork).toISOString(),
      infectiousQuarantineStart: new Date(this.data.startQuarantine).toISOString(),
      infectiousQuarantineEnd: new Date(this.data.endQuarantine).toISOString(),
      infectiousIsolationStart: new Date(this.data.startIsolation).toISOString(),
      infectiousIsolationEnd: new Date(this.data.endIsolation).toISOString(),
      unableToWorkStart: new Date(this.data.startUnableToWork).toISOString(),
      unableToWorkEnd: new Date(this.data.endUnableToWork).toISOString(),
      diagnosedIncapacityDate: new Date(this.data.dateWhenTheDoctorDiagnosed).toISOString(),
      partialSicknessAllowanceStart: null,
      partialSicknessAllowanceEnd: null,
      rehabilitationNeed: this.data.rehabilitationNeed,
      recommendRehabNeedsAssessment: this.data.forRehabilitationNeedAssessment,
      recommendMedicalRehabilitation: this.data.forMedicalRehabilitation,
      recommendVocationalRehabilitation: this.data.forVocationalRehabilitation,
      additionalInformation: this.data.additionalInformation,
      signaturePlace: this.data.place,
      signatureDate: this.data.time,
      signerName: this.data.nameOfSinger || "string",
      signerIdentificationCode: this.data.identificationCode || "string",
      signerSpecialtyCode: this.data.specialty || "string",
      signerPhoneNumber: this.data.telephoneNumber || "string",
      status: "string",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1998-12-28T16:08:29.051Z"
    }

    this.patientService.createMedicalCertificateA(tempData).subscribe({
      next: (data) => {
        console.log("save prescription data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();  
      },
      error: (error) => {
        console.error('Error saving prescription data:', error);
        this.showErrorMessage(error);
      }
    });
  }

}
 