import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';

@Component({
  selector: 'app-medical-certificate-b',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-b.component.html',
  styleUrls: ['./medical-certificate-b.component.css']
})
export class MedicalCertificateBComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() practitionerId: string | null = null;
  @Input() patient: any;
  @Input() data: any;

  practitionerName: string | null = null;
  patientGuid: string | null = null;
  patientName: string | null = null;
  age: string | null = null;
  loadingPatient = false;
  patientId: string | null = null;
  eventId: string | null = null;


  delayedDisplayError = false;
  patientNativeLanguageError = false;
  patientServiceLanguageError = false;
  placeError = false;
  screenWidth: number;


  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private appointmentService: AppointmentService,
    private apiPatientService: ApiPatientService
  ) { }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    this.updateWorkAbility();
    this.updateRehabilitation();
    this.updateMedicines();
    this.updateOtherPurpose();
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

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  onWorkAbilityChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.workAbility = checked;
    this.data.partialSicknessAllowance = checked;
    this.data.sicknessAllowance = checked;
    this.data.rehabilitationAllowance = checked;
    this.data.partialRehabilitationAllowance = checked;
    this.data.careerPension = checked;
    this.data.statutoryOccupationalHealthStatement = checked;
    this.data.otherBoardStatement = checked;
    this.onFieldChange();
  }

  updateWorkAbility() {
    const allChecked =
      this.data.partialSicknessAllowance &&
      this.data.sicknessAllowance &&
      this.data.rehabilitationAllowance &&
      this.data.partialRehabilitationAllowance &&
      this.data.careerPension &&
      this.data.statutoryOccupationalHealthStatement &&
      this.data.otherBoardStatement;
    this.data.workAbility = allChecked;
    this.onFieldChange();
  }

  updateRehabilitation() {
    const allChecked =
      this.data.medicalRehabilitation &&
      this.data.rehabilitationPsychotherapy &&
      this.data.vocationalRehabilitation &&
      this.data.youngPersonRehabilitation;
    this.data.rehabilitation = allChecked;
    this.onFieldChange();
  }

  onRehabilitationChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.rehabilitation = checked;
    this.data.medicalRehabilitation = checked;
    this.data.rehabilitationPsychotherapy = checked;
    this.data.vocationalRehabilitation = checked;
    this.data.youngPersonRehabilitation = checked;
    this.onFieldChange();
  }

  updateMedicines() {
    this.data.medications = this.data.reimbursementRightsForMedications;
    this.onFieldChange();

  }

  onMedicationsChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.reimbursementRightsForMedications = checked;
    this.data.medications = checked;
    this.onFieldChange();

  }

  updateOtherPurpose() {
    this.data.otherPurpose = this.data.statementForAnotherPurposes;
    this.onFieldChange();
  }

  onOtherPurposeChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.statementForAnotherPurposes = checked;
    this.data.otherPurpose = checked;
    this.onFieldChange();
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

  calculateAge(birthday: string): number {
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  // Add a getter to calculate age from birthday
  get patientAge(): string | null {
    const birthday = this.patient?.birthday;
    if (!birthday) return null;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    this.age = age + '';
    return age + '';
  }

  onSaveClick() {
    this.delayedDisplayError = !this.data.delayedDisplay;
    this.patientNativeLanguageError = !this.data.patientNativeLanguage;
    this.patientServiceLanguageError = !this.data.patientServiceLanguage;
    this.placeError = !this.data.place || this.data.place.trim() === '';
    if (
      this.delayedDisplayError ||
      this.patientNativeLanguageError ||
      this.patientServiceLanguageError ||
      this.placeError
    ) {
      return;
    }
    // Save logic here
    var tempData = {
      certificateNumber: "string",
      certificateType: "Medical Certificate B",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      appointmentId: this.eventId || this.data.appointmentId,
      patientName: this.patient.fullName || this.patient.FullName,
      patientAge: this.age,
      patientPersonalIdentificationCode: this.patient.patientId,
      patientNativeLanguage: this.data.patientNativeLanguage,
      patientServiceLanguage: this.data.patientServiceLanguage,
      delayDisplayToPatient: false,
      delayType: "string",
      delayUntil: "1993-07-30T17:36:02.803Z",
      knowPatientHealthConditionPersonally: this.data.knowThePatientHealth,
      reviewedPatientRecords: this.data.reviewedPatientRecords,
      doNotKnowPatientPreviousHealthCondition: this.data.dontKnowPatientPreviousHealth,
      statementBasedOnRemoteConsultation: this.data.basedOnRemoteConsultation,
      purposePartialSicknessAllowance: this.data.partialSicknessAllowance,
      purposeSicknessAllowance: this.data.sicknessAllowance,
      purposeRehabilitationAllowanceDisabilityPension: this.data.rehabilitationAllowance,
      purposePartialRehabilitationAllowancePartialDisabilityPension: this.data.partialRehabilitationAllowance,
      purposeCareerPension: this.data.careerPension,
      purposeStatutoryOccupationalHealthStatement: this.data.statutoryOccupationalHealthStatement,
      purposeOtherBroadStatementWorkAbility: this.data.otherBoardStatement,
      purposeMedicalRehabilitation: this.data.medicalRehabilitation,
      purposeRehabilitationPsychotherapy: this.data.rehabilitationPsychotherapy,
      purposeVocationalRehabilitation: this.data.vocationalRehabilitation,
      purposeYoungPersonRehabilitationAllowance: this.data.youngPersonRehabilitation,
      purposeReimbursementRightsMedications: this.data.reimbursementRightsForMedications,
      purposeOther: this.data.statementForAnotherPurposes,
      purposeOtherText: "string",
      hasAttachmentsToBeSentByMail: this.data.attachmentsToTheStatement,
      doctorName: this.data.doctorName || "string",
      signatureDate: this.data.date,
      signaturePlace: this.data.place,
      doctorIdentificationCode: this.data.identificationCode || "string",
      doctorWorkplacePhone: this.data.doctorOfficePhone || "string",
      doctorSpecialty: this.data.specialty || "string",
      physicianInTrainingSpecialty: this.data.specialtyOfThePhysician || "string",
      physicianWorkplace: this.data.physicianWorkPlace || "string",
      treatingUnit: this.data.treatingUnit || "string",
      status: "string",
      signerPhoneNumber: "string",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1987-11-19T04:35:02.953Z"
    }

    this.patientService.createMedicalCertificateB(tempData).subscribe({
      next: (data) => {
        console.log("save medical certificate b data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();  
      },
      error: (error) => {
        console.error('Error saving medical certificate b data:', error);
        this.showErrorMessage(error);
      }
    });
  }

} 
