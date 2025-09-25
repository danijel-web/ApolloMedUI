import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';

@Component({
  selector: 'app-medical-certificate-c',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-c.component.html',
  styleUrls: ['./medical-certificate-c.component.css']
})
export class MedicalCertificateCComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;
  @Input() practitionerId: string | null = null;
  @Input() patient: any; 

  patientId: string | null = null;
  eventId: string | null = null;

  personalIdError = false;
  lastAndFirstNameError = false;
  streetAddressError = false;
  postalCodeError = false;
  postalCityError = false;
  nameAddressOfGuardianError = false;
  diseasesAffectingFunctionalError = false;
  onsetAndProgressionOfDiseaseError = false;
  previousExaminationsTreatmentsError = false;
  currentSymptomsError = false;
  clinicalError = false;
  examinationError = false;
  dateError = false;
  weightError = false;
  heightError = false;
  mentalStateAndMemoryError = false;
  resultOfFunctionalCapacityAssessmentError = false;
  movingAroundIndoorsError = false;
  dressingError = false;
  personalHygieneWashingError = false;
  eatingCookingError = false;
  intrectingWithOtherPeopleError = false;
  managingPersonalAffairsMemoryVisionHearingError = false;
  takingMedicationsError = false;
  cleaningLaundryErrandsOutsideTheHomeError = false;
  needAssistiveDevicesDescError = false;
  careAndExaminationsPerformedError = false;
  medicationsInUseError = false;
  additionalInformationError = false;
  signDateError = false;
  doctorError = false;
  dayNurseError = false;
  publicHealthNurseError = false;
  healthcareUnitWhereError = false;
  hasFunctionalCapacityDescError = false;
  doesTheCareSupervisionDescError = false;
  hasFunctionalCapacityDeclinedDescError = false;
  greaterStrainAndDependencyFor16DescError = false;
  doesTheCareAndRehabilitationDescError = false;

  signDateErrorMessage = '';
  dayNurseErrorMessage = '';
  dateErrorMessage = '';
  personalIdErrorMessage = '';
  screenWidth: number;

  practitionerName: string | null = null;

  patientGuid: string | null = null;
  patientName: string | null = null;
  loadingPatient = false;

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

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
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
    if (!this.data.personalId) {
      this.personalIdError = true;
      this.personalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.personalId)) {
      this.personalIdError = true;
      this.personalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.personalIdError = false;
      this.personalIdErrorMessage = '';
    }

    this.lastAndFirstNameError = !this.data.lastAndFirstName || this.data.lastAndFirstName.trim() === '';
    this.streetAddressError = !this.data.streetAddress || this.data.streetAddress.trim() === '';
    this.postalCodeError = !this.data.postalCode || this.data.postalCode.trim() === '';
    this.postalCityError = !this.data.postalCity || this.data.postalCity.trim() === '';
    this.nameAddressOfGuardianError = !this.data.nameAddressOfGuardian || this.data.nameAddressOfGuardian.trim() === '';
    this.diseasesAffectingFunctionalError = !this.data.diseasesAffectingFunctional || this.data.diseasesAffectingFunctional.trim() === '';
    this.onsetAndProgressionOfDiseaseError = !this.data.onsetAndProgressionOfDisease || this.data.onsetAndProgressionOfDisease.trim() === '';
    this.previousExaminationsTreatmentsError = !this.data.previousExaminationsTreatments || this.data.previousExaminationsTreatments.trim() === '';
    this.currentSymptomsError = !this.data.currentSymptoms || this.data.currentSymptoms.trim() === '';
    this.clinicalError = !this.data.clinical || this.data.clinical.trim() === '';
    this.examinationError = !this.data.examination || this.data.examination.trim() === '';

    if (!this.data.date) {
      this.dateError = true;
      this.dateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.date)) {
      this.dateError = true;
      this.dateErrorMessage = 'INVALID_INPUT';
    } else {
      this.dateError = false;
      this.dateErrorMessage = '';
    }

    this.weightError = !this.data.weight || this.data.weight.trim() === '';
    this.heightError = !this.data.height || this.data.height.trim() === '';
    this.mentalStateAndMemoryError = !this.data.mentalStateAndMemory || this.data.mentalStateAndMemory.trim() === '';
    this.resultOfFunctionalCapacityAssessmentError = !this.data.resultOfFunctionalCapacityAssessment || this.data.resultOfFunctionalCapacityAssessment.trim() === '';
    this.movingAroundIndoorsError = !this.data.movingAroundIndoors || this.data.movingAroundIndoors.trim() === '';
    this.dressingError = !this.data.dressing || this.data.dressing.trim() === '';
    this.personalHygieneWashingError = !this.data.personalHygieneWashing || this.data.personalHygieneWashing.trim() === '';
    this.eatingCookingError = !this.data.eatingCooking || this.data.eatingCooking.trim() === '';
    this.intrectingWithOtherPeopleError = !this.data.intrectingWithOtherPeople || this.data.intrectingWithOtherPeople.trim() === '';
    this.managingPersonalAffairsMemoryVisionHearingError = !this.data.managingPersonalAffairsMemoryVisionHearing || this.data.managingPersonalAffairsMemoryVisionHearing.trim() === '';
    this.takingMedicationsError = !this.data.takingMedications || this.data.takingMedications.trim() === '';
    this.cleaningLaundryErrandsOutsideTheHomeError = !this.data.cleaningLaundryErrandsOutsideTheHome || this.data.cleaningLaundryErrandsOutsideTheHome.trim() === '';
    this.needAssistiveDevicesDescError = !this.data.needAssistiveDevicesDesc || this.data.needAssistiveDevicesDesc.trim() === '';
    this.careAndExaminationsPerformedError = !this.data.careAndExaminationsPerformed || this.data.careAndExaminationsPerformed.trim() === '';
    this.medicationsInUseError = !this.data.medicationsInUse || this.data.medicationsInUse.trim() === '';
    this.additionalInformationError = !this.data.additionalInformation || this.data.additionalInformation.trim() === '';
    
    if (!this.data.signDate) {
      this.signDateError = true;
      this.signDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.signDate)) {
      this.signDateError = true;
      this.signDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.signDateError = false;
      this.signDateErrorMessage = '';
    }

    this.doctorError = !this.data.doctor || this.data.doctor.trim() === '';
    
    if (!this.data.dayNurse) {
      this.dayNurseError = true;
      this.dayNurseErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.dayNurse)) {
      this.dayNurseError = true;
      this.dayNurseErrorMessage = 'INVALID_INPUT';
    } else { 
      this.dayNurseError = false;
      this.dayNurseErrorMessage = '';
    }

    this.publicHealthNurseError = !this.data.publicHealthNurse || this.data.publicHealthNurse.trim() === '';
    this.healthcareUnitWhereError = !this.data.healthcareUnitWhere || this.data.healthcareUnitWhere.trim() === '';
    this.hasFunctionalCapacityDescError = this.data.hasFunctionalCapacity === 'yes' && (!this.data.hasFunctionalCapacityDesc || this.data.hasFunctionalCapacityDesc.trim() === '');
    this.doesTheCareSupervisionDescError = this.data.doesTheCareSupervision === 'yes' && (!this.data.doesTheCareSupervisionDesc || this.data.doesTheCareSupervisionDesc.trim() === '');
    this.hasFunctionalCapacityDeclinedDescError = this.data.hasFunctionalCapacityDeclined === 'temporarily' && (!this.data.hasFunctionalCapacityDeclinedDesc1 || !this.data.hasFunctionalCapacityDeclinedDesc2 || !this.data.hasFunctionalCapacityDeclinedDesc3);
    this.greaterStrainAndDependencyFor16DescError = this.data.greaterStrainAndDependencyFor16 === 'temporarily' && (!this.data.greaterStrainAndDependencyFor16Desc1 || !this.data.greaterStrainAndDependencyFor16Desc2 || !this.data.greaterStrainAndDependencyFor16Desc3);
    this.doesTheCareAndRehabilitationDescError = this.data.doesTheCareAndRehabilitation === 'yes' && (!this.data.doesTheCareAndRehabilitationDesc || this.data.doesTheCareAndRehabilitationDesc.trim() === '');

    if (
      this.personalIdError ||
      this.lastAndFirstNameError ||
      this.streetAddressError ||
      this.postalCodeError ||
      this.postalCityError ||
      this.nameAddressOfGuardianError ||
      this.diseasesAffectingFunctionalError ||
      this.onsetAndProgressionOfDiseaseError ||
      this.previousExaminationsTreatmentsError ||
      this.currentSymptomsError ||
      this.clinicalError ||
      this.examinationError ||
      this.dateError ||
      this.weightError ||
      this.heightError ||
      this.mentalStateAndMemoryError ||
      this.resultOfFunctionalCapacityAssessmentError ||
      this.movingAroundIndoorsError ||
      this.dressingError ||
      this.personalHygieneWashingError ||
      this.eatingCookingError ||
      this.intrectingWithOtherPeopleError ||
      this.managingPersonalAffairsMemoryVisionHearingError ||
      this.takingMedicationsError ||
      this.cleaningLaundryErrandsOutsideTheHomeError ||
      this.needAssistiveDevicesDescError ||
      this.careAndExaminationsPerformedError ||
      this.medicationsInUseError ||
      this.additionalInformationError ||
      this.signDateError ||
      this.doctorError ||
      this.dayNurseError ||
      this.publicHealthNurseError ||
      this.healthcareUnitWhereError ||
      this.hasFunctionalCapacityDescError ||
      this.doesTheCareSupervisionDescError ||
      this.hasFunctionalCapacityDeclinedDescError ||
      this.greaterStrainAndDependencyFor16DescError ||
      this.doesTheCareAndRehabilitationDescError
    ) {
      return;
    }
    var tempData = {
      certificateNumber: "string",
      certificateType: "Medical Certificate C",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      appointmentId: this.eventId,
      patientPersonalIdentificationCode: this.data.personalId,
      patientLastAndFirstName: this.data.lastAndFirstName,
      patientStreetAddress: this.data.streetAddress,
      patientPostalCode: this.data.postalCode,
      patientPostalCity: this.data.postalCity,
      guardianOrLegalRepresentativeNameAndAddress: this.data.nameAddressOfGuardian,
      diseasesAffectingFunctionalCapacity: this.data.diseasesAffectingFunctional,
      hasFunctionalCapacityBeenImpairedContinuously: this.data.hasFunctionalCapacity == 'yes' ? true : false,
      functionalCapacityImpairedSince: this.data.hasFunctionalCapacityDesc ? new Date(this.data.hasFunctionalCapacityDesc).toISOString() : null,
      functionalCapacityDetails: "string",
      careSupervisionRehabilitationCausesAboveAverageStrain: this.data.doesTheCareSupervision == 'yes' ? true : false,
      careSupervisionRehabilitationStrainSince: this.data.doesTheCareSupervisionDesc ? new Date(this.data.doesTheCareSupervisionDesc).toISOString() : null,
      careSupervisionRehabilitationDetails: "string",
      onsetAndProgressionOfDisease: this.data.onsetAndProgressionOfDisease,
      previousExaminationsTreatmentsRehabilitation: this.data.previousExaminationsTreatments,
      currentSymptoms: this.data.currentSymptoms,
      clinicalExaminationDate: this.data.clinical ? new Date(this.data.clinical).toISOString() : null,
      weightKg: this.data.weight,
      heightCm: this.data.height,
      mentalStateAndMemory: this.data.mentalStateAndMemory,
      functionalCapacityAssessmentResults: this.data.resultOfFunctionalCapacityAssessment,
      functionalCapacityDescription: "String",
      movingIndoorsOrOutdoors: this.data.movingAroundIndoors,
      dressing: this.data.dressing,
      personalHygieneWashingToileting: this.data.personalHygieneWashing,
      eatingCooking: this.data.eatingCooking,
      interactionWithOtherPeople: this.data.intrectingWithOtherPeople,
      managingPersonalAffairsMemoryVisionHearing: this.data.managingPersonalAffairsMemoryVisionHearing,
      takingMedicationsNursingCareOxygenTherapy: this.data.takingMedications,
      cleaningLaundryErrandsOutsideHome: this.data.cleaningLaundryErrandsOutsideTheHome,
      wheelchairSelfPropelled: this.data.selfAccessWheelchair,
      wheelchairAssisted: this.data.assistedWheelchair,
      walkerRollator: this.data.walkerRollator,
      crutchesAxillaryCrutches: this.data.cruises,
      otherAssistiveDevice: this.data.otherSpecify,
      otherAssistiveDeviceSpecification: this.data.needAssistiveDevicesDesc,
      hasSeparateAttachment: this.data.separateAttachment == 'yes' ? true : false,
      careAndRehabilitationPlan: "string",
      surgeryPlanAndEstimatedTiming: "string",
      typeOfSpecialDiet: "string",
      careAndExaminationsPerformedAtHome: this.data.careAndExaminationsPerformed,
      medicationsInUse: this.data.medicationsInUse,
      hasFunctionalCapacityDeclined: this.data.hasFunctionalCapacityDeclined == 'yes' ? true : false,
      functionalCapacityDeclinedTemporarily: this.data.hasFunctionalCapacityDeclined == 'temporarily' ? true : false,
      functionalCapacityDeclinedPermanently: this.data.hasFunctionalCapacityDeclined == 'permanently' ? true : false,
      functionalCapacityDeclinedTemporaryStartDate: this.data.hasFunctionalCapacityDeclinedDesc1 ? new Date(this.data.hasFunctionalCapacityDeclinedDesc1).toISOString() : null,
      functionalCapacityDeclinedTemporaryEndDate: this.data.hasFunctionalCapacityDeclinedDesc2 ? new Date(this.data.hasFunctionalCapacityDeclinedDesc2).toISOString() : null,
      functionalCapacityDeclinedTemporaryReason: this.data.hasFunctionalCapacityDeclinedDesc3,
      causesGreaterThanUsualBurdenForMinor: this.data.greaterStrainAndDependencyFor16 == 'yes' ? true : false,
      burdenForMinorTemporarily: this.data.greaterStrainAndDependencyFor16 == 'temporarily' ? true : false,
      burdenForMinorPermanently: this.data.greaterStrainAndDependencyFor16 == 'permanently' ? true : false,
      burdenForMinorTemporaryStartDate: this.data.greaterStrainAndDependencyFor16Desc1 ? new Date(this.data.greaterStrainAndDependencyFor16Desc1).toISOString() : null,
      burdenForMinorTemporaryEndDate: this.data.greaterStrainAndDependencyFor16Desc2 ? new Date(this.data.greaterStrainAndDependencyFor16Desc2).toISOString() : null,
      burdenForMinorTemporaryReason: this.data.greaterStrainAndDependencyFor16Desc3 ||"string",
      careRehabilitationUnder16CausesAboveAverageStrain: this.data.doesTheCareAndRehabilitation == 'yes' ? true : false,
      careRehabilitationUnder16Details: this.data.doesTheCareAndRehabilitationDesc,
      strainFrequency: this.data.howOften,
      prognosisOfDisease: this.data.prognosisOfTheDisease,
      additionalInformation: this.data.additionalInformation,
      doctorName: this.data.doctor,
      doctorSignatureDate: this.data.signDate ? new Date(this.data.signDate).toISOString() : null,
      publicHealthNurseName: this.data.publicHealthNurse,
      publicHealthNurseSignatureDate: this.data.dayNurse ? new Date(this.data.dayNurse).toISOString() : null,
      healthcareUnitWhereStatementPrepared: this.data.healthcareUnitWhere,
      applicantConsentsToDirectSending: this.data.applicantAgree == "yes" ? true : false,
      signerPhoneNumber: "string",
      status: "string",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1971-11-14T20:10:22.354Z"
    };
    this.patientService.createMedicalCertificateC(tempData).subscribe({
      next: (data) => {
        console.log("save medical certificate c data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error saving medical certificate c data:', error);
        this.showErrorMessage(error);
      }
    });
  }


} 