import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AddDiagnosisModalComponent } from '../modal/add-diagnosis/add-diagnosis-modal.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';
@Component({
  selector: 'app-medical-certificate-d',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, AddDiagnosisModalComponent, TranslateModule],
  templateUrl: './medical-certificate-d.component.html',
  styleUrls: ['./medical-certificate-d.component.css']
})
export class MedicalCertificateDComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Input() dontShowMedicationListWidth: string;
  @Input() practitionerId: string | null = null;
  @Input() patient: any; 

  patientId: string | null = null;
  eventId: string | null = null;
  practitionerName: string | null = null;

  showAddDiagnosisModal = false;

  delayedDisplayError = false;
  parentPersonalIdError = false;
  parentFirstNameError = false;
  parentLastNameError = false;
  guardianPersonalIdError = false;
  guardianFirstNameError = false;
  guardianLastNameError = false;
  theChildHasADiseaseIllnessOrInjuryError = false;
  theChildIllnessIsRapidlyProgressingError = false;
  anyOtherRelevantRemarksError = false;
  contactPersonFirstNameError = false;
  contactPersonLastNameError = false;
  contactPersonEmailAddressError = false;
  contactPersonPhoneNumberError = false;
  placeOfSignatureError = false;

  contactPersonEmailAddressErrorMessage = '';
  contactPersonPhoneNumberErrorMessage = '';
  parentPersonalIdErrorMessage = '';
  guardianPersonalIdErrorMessage = '';


  emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  phoneNumberPattern = /^\+?[0-9]{7,15}$/;

  screenWidth: number;

  patientGuid: string | null = null;
  patientName: string | null = null;

  loadingPatient = false;

  childAge: string | null = null;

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
    this.loadAppointmentDetails();
    this.loadPatientGuid();
    // Set default name and age from patient if not already set
    if (this.patient) {
      if (!this.data.name && (this.patient.fullName || this.patient.name)) {
        this.data.name = this.patient.fullName || this.patient.name;
      }
      if (!this.data.age && this.patient.birthday) {
        this.data.age = this.calculateAge(this.patient.birthday).toString();
      }
    }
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

  get childAgeValue(): string | null {
    const birthday = this.patient?.birthday;
    if (!birthday) return null;
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    this.childAge = age + '';
    return age + '';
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

 
  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  sortByDate() {
    this.data.diagnoses.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.data.sortAsc ? dateA - dateB : dateB - dateA;
    });
    this.data.sortAsc = !this.data.sortAsc;
  }

  openAddDiagnosisModal() {
    this.showAddDiagnosisModal = true;
  }

  closeAddDiagnosisModal() {
    this.showAddDiagnosisModal = false;
  }

  onAddDiagnosis(newDiagnosis: { icdText: string, icdCode: string, date: string }) {
    this.data.diagnoses = [
      ...this.data.diagnoses,
      {
        icdText: newDiagnosis.icdText,
        icdCode: newDiagnosis.icdCode,
        date: newDiagnosis.date
      }
    ];
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  isSevenDigitNumber(input: string) {
    return /^\d{7}$/.test(input);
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
    this.delayedDisplayError = !this.data.delayedDisplayToPatient;
    if (!this.data.parentPersonalId) {
      this.parentPersonalIdError = true;
      this.parentPersonalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.parentPersonalId)) {
      this.parentPersonalIdError = true;
      this.parentPersonalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.parentPersonalIdError = false;
      this.parentPersonalIdErrorMessage = '';
    }
    this.parentFirstNameError = !this.data.parentFirstName;
    this.parentLastNameError = !this.data.parentLastName;

    if (!this.data.guardianPersonalId) {
      this.guardianPersonalIdError = true;
      this.guardianPersonalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.guardianPersonalId)) {
      this.guardianPersonalIdError = true;
      this.guardianPersonalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.guardianPersonalIdError = false;
      this.guardianPersonalIdErrorMessage = '';
    }
    this.guardianFirstNameError = !this.data.guardianFirstName;
    this.guardianLastNameError = !this.data.guardianLastName;

    this.theChildHasADiseaseIllnessOrInjuryError = !this.data.theChildHasADiseaseIllnessOrInjury;
    this.theChildIllnessIsRapidlyProgressingError = !this.data.theChildIllnessIsRapidlyProgressing;
    this.anyOtherRelevantRemarksError = !this.data.anyOtherRelevantRemarks;
    this.contactPersonFirstNameError = !this.data.contactPersonFirstName;
    this.contactPersonLastNameError = !this.data.contactPersonLastName;
    
    if (!this.data.contactPersonEmailAddress) {
      this.contactPersonEmailAddressError = true;
      this.contactPersonEmailAddressErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.emailPattern.test(this.data.contactPersonEmailAddress)) {
      this.contactPersonEmailAddressError = true;
      this.contactPersonEmailAddressErrorMessage = 'INVALID_INPUT';
    } else {
      this.contactPersonEmailAddressError = false;
      this.contactPersonEmailAddressErrorMessage = '';
    }

    if (!this.data.contactPersonPhoneNumber) {
      this.contactPersonPhoneNumberError = true;  
      this.contactPersonPhoneNumberErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.contactPersonPhoneNumber)) {
      this.contactPersonPhoneNumberError = true;
      this.contactPersonPhoneNumberErrorMessage = 'INVALID_INPUT';
    } else {
      this.contactPersonPhoneNumberError = false;
      this.contactPersonPhoneNumberErrorMessage = '';
    }

    this.placeOfSignatureError = !this.data.placeOfSignature;

    if (
      this.delayedDisplayError ||
      this.parentPersonalIdError ||
      this.parentFirstNameError ||
      this.parentLastNameError ||
      this.guardianPersonalIdError ||
      this.guardianFirstNameError ||
      this.guardianLastNameError ||
      this.theChildHasADiseaseIllnessOrInjuryError ||
      this.theChildIllnessIsRapidlyProgressingError ||
      this.anyOtherRelevantRemarksError ||
      this.contactPersonFirstNameError ||
      this.contactPersonLastNameError ||
      this.contactPersonEmailAddressError ||
      this.contactPersonPhoneNumberError ||
      this.placeOfSignatureError
    ) {
      return;
    }
    var tempData ={
      certificateNumber: "string",
      certificateType: "Medical Certificate D",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      appointmentId: this.eventId,
      childName: this.data.name,
      childPersonalIdentificationCode: "s",
      delayDisplayToPatient: true,
      delayUntil: "1975-12-05T10:52:47.872Z",
      delayReason: "string",
      childAge: this.data.age,
      parent1Id: this.data.parentPersonalId,
      parent1FirstName: this.data.parentFirstName,
      parent1LastName: this.data.parentLastName,
      parent2Id: this.data.guardianPersonalId,
      parent2FirstName: this.data.guardianFirstName,
      parent2LastName: this.data.guardianLastName,
      diagnosesJson: JSON.stringify(this.data.diagnoses),
      careInHospital: this.data.inHospital,
      careAtOutpatientClinic: this.data.atTheHospitalOutpatientClinic,
      careInHomeCare: this.data.inHomeCareRelatedToHospital,
      careTrialPeriodAtSchool: this.data.inHomeCareIncludingTemporaryTrialPeriod,
      careRehabilitation: this.data.parentParticipationInChildRehabilitation,
      severeLeukemia: this.data.leukemia,
      severeMalignantTumor: this.data.malignantTumor,
      severeHeartDefect: this.data.severeHeartFailure,
      severeAccident: this.data.severeAccident,
      severeBurnInjury: this.data.severeBurnInjury,
      severeMentalHealthDisorder: this.data.severeMentalHealthDisorder,
      severeDevelopmentalDisability: this.data.severeDevelopmentalDisability,
      severeNeurologicalDisease: this.data.severeNeurologicalDisease,
      severePulmonaryDisease: this.data.severePulmonaryDisease,
      severeRheumatoidArthritis: this.data.severeRheumatoidArthritis,
      difficultToControlDiabetes: this.data.difficultToControlDiabetes,
      otherSevereIllness: this.data.theChildHasADiseaseIllnessOrInjury,
      rapidlyProgressingTreatmentPhase: this.data.theChildIllnessIsRapidlyProgressing,
      specialCareReason: this.data.treatmentOfTheChildIllnessHasStartedAnd,
      seriousMedicalReason: this.data.theImplementationOfTheChildCareOrUnexpectedWorsening,
      otherRemarks: this.data.anyOtherRelevantRemarks,
      contactPersonFirstName: this.data.contactPersonFirstName,
      contactPersonLastName: this.data.contactPersonLastName,
      contactPersonEmail: this.data.contactPersonEmailAddress,
      contactPersonPhone: this.data.contactPersonPhoneNumber,
      signaturePlace: this.data.placeOfSignature,
      signatureDate: this.data.dateOfSignature,
      signerName: this.data.nameOfSigner,
      signerIdentificationCode: this.data.signerIdentificationCode,
      workplace: this.data.workplace,
      treatingUnit: this.data.treatingUnit,
      workplacePhoneNumber: this.data.workplacePhoneNumber,
      physicianSpecialty: this.data.physicianSpecialty,
      specialtyOfPhysicianInTraining: this.data.specialtyOfPhysicianInTraining,
      status: "string",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1952-01-17T08:15:40.342Z"
    }

    this.patientService.createMedicalCertificateD(tempData).subscribe({
      next: (data) => {
        console.log("save medical certificate d data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error saving medical certificate d data:', error);
        this.showErrorMessage(error);
      }
    });
  }
 } 