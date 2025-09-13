import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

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

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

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
    const message = this.translationService['translate'].instant('CLOSE_WITH_UNSAVED_DATA!');
    const title = this.translationService['translate'].instant('WARNING');
    this.toastr.warning(message, title, {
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
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }
} 