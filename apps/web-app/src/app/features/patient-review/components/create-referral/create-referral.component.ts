import { Component, Output, EventEmitter, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
@Component({
  selector: 'app-create-referral',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, TranslateModule],
  templateUrl: './create-referral.component.html',
  styleUrls: ['./create-referral.component.css']
})
export class CreateReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() saveCreateReferral = new EventEmitter<any>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();

  patientId: string | null = null;
  eventId: string | null = null;

  phoneNumberPattern = /^\+?[0-9]{7,15}$/;

  referingInstitutionError = false;
  dateError = false;
  dateOfReferralReceiptError = false;
  nameAndAddressOfReceivingHospitalError = false;
  specialtyToWhichReferredError = false;
  personalIdError = false;
  patientLastAndFirstNamesError = false;
  occupationError = false;
  patientStreetAddressError = false;
  postalCodeError = false;
  postalCityError = false;
  homeMunicipalityError = false;
  phoneNumberHomeError = false;
  phoneNumberWorkError = false;
  diagnosisOrCardinalSymptomError = false;
  medicalHisoryCurrentIllnessError = false;
  referringPhysicianSignatureError = false;
  referringPhysicianAddressError = false;
  careLevelGroupError = false;
  chiefPhysicianApprovalError = false;
  hospitalError = false;
  phoneNumberError = false;
  patientBringsAttachesOtherDescError = false;

  dateErrorMessage = '';
  dateOfReferralReceiptErrorMessage = '';
  phoneNumberHomeErrorMessage = '';
  phoneNumberWorkErrorMessage = '';
  phoneNumberErrorMessage = '';
  personalIdErrorMessage = '';

  screenWidth: number;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService
  ) { }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    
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
    this.referingInstitutionError = !this.data.referingInstitution;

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

    if (!this.data.dateOfReferralReceipt) {
      this.dateOfReferralReceiptError = true;
      this.dateOfReferralReceiptErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.dateOfReferralReceipt)) {
      this.dateOfReferralReceiptError = true;
      this.dateOfReferralReceiptErrorMessage = 'INVALID_INPUT';
    } else {
      this.dateOfReferralReceiptError = false;
      this.dateOfReferralReceiptErrorMessage = '';
    }

    this.nameAndAddressOfReceivingHospitalError = !this.data.nameAndAddressOfReceivingHospital;
    this.specialtyToWhichReferredError = !this.data.specialtyToWhichReferred;
    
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

    this.patientLastAndFirstNamesError = !this.data.patientLastAndFirstNames;
    this.occupationError = !this.data.occupation;
    this.patientStreetAddressError = !this.data.patientStreetAddress;
    this.postalCodeError = !this.data.postalCode;
    this.postalCityError = !this.data.postalCity;
    this.homeMunicipalityError = !this.data.homeMunicipality;
    
    if (!this.data.phoneNumberHome) {
      this.phoneNumberHomeError = true;
      this.phoneNumberHomeErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.phoneNumberHome)) {
      this.phoneNumberHomeError = true;
      this.phoneNumberHomeErrorMessage = 'INVALID_INPUT';
    } else {
      this.phoneNumberHomeError = false;
      this.phoneNumberHomeErrorMessage = '';
    }

    if (!this.data.phoneNumberWork) {
      this.phoneNumberWorkError = true;
      this.phoneNumberWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.phoneNumberWork)) {
      this.phoneNumberWorkError = true;
      this.phoneNumberWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.phoneNumberWorkError = false;
      this.phoneNumberWorkErrorMessage = '';
    }

    this.diagnosisOrCardinalSymptomError = !this.data.diagnosisOrCardinalSymptom;
    this.medicalHisoryCurrentIllnessError = !this.data.medicalHisoryCurrentIllness;
    this.referringPhysicianSignatureError = !this.data.referringPhysicianSignature;
    this.referringPhysicianAddressError = !this.data.referringPhysicianAddress;
    this.careLevelGroupError = !this.data.careLevelGroup;
    this.chiefPhysicianApprovalError = !this.data.chiefPhysicianApproval;
    this.hospitalError = !this.data.hospital;
    
    if (!this.data.phoneNumber) {
      this.phoneNumberError = true;
      this.phoneNumberErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.phoneNumber)) {
      this.phoneNumberError = true;
      this.phoneNumberErrorMessage = 'INVALID_INPUT';
    } else {
      this.phoneNumberError = false;
      this.phoneNumberErrorMessage = '';
    }

    this.patientBringsAttachesOtherDescError = this.data.patientBringsAttaches === 'other' && (!this.data.patientBringsAttachesOtherDesc || this.data.patientBringsAttachesOtherDesc.trim() === '');


    if (
      this.referingInstitutionError ||
      this.dateError ||
      this.dateOfReferralReceiptError ||
      this.nameAndAddressOfReceivingHospitalError ||
      this.specialtyToWhichReferredError ||
      this.personalIdError ||
      this.patientLastAndFirstNamesError ||
      this.occupationError ||
      this.patientStreetAddressError ||
      this.postalCodeError ||
      this.postalCityError ||
      this.homeMunicipalityError ||
      this.phoneNumberHomeError ||
      this.phoneNumberWorkError ||
      this.diagnosisOrCardinalSymptomError ||
      this.medicalHisoryCurrentIllnessError ||
      this.referringPhysicianSignatureError ||
      this.referringPhysicianAddressError ||
      this.careLevelGroupError ||
      this.chiefPhysicianApprovalError ||
      this.hospitalError ||
      this.phoneNumberError ||
      this.patientBringsAttachesOtherDescError
    ) {
      return;
    }
    var tempData = {
      patientId: "69d6bf03-30b1-4029-af8c-472ea7b0ddb1",
      practitionerId: "ed09aecd-d1e1-49c3-9f6e-ec56b5c798af",
      appointmentId: this.eventId,
      sendingUnitAndAddress: this.data.referingInstitution,
      referralDate: this.data.date ? new Date(this.data.date).toISOString() : null,
      referralArrivalDate: this.data.dateOfReferralReceipt ? new Date(this.data.dateOfReferralReceipt).toISOString() : null,
      receivingHospitalAndClinic: this.data.nameAndAddressOfReceivingHospital,
      targetSpecialty: this.data.specialtyToWhichReferred,
      urgencyClass: this.data.urgencyClassification,
      nationalId: this.data.personalId,
      patientFullName: this.data.patientLastAndFirstNames,
      profession: this.data.occupation,
      patientAddress: this.data.patientStreetAddress,
      postalCode: this.data.postalCode,
      postOffice: this.data.postalCity,
      municipality: this.data.homeMunicipality,
      phoneHome: this.data.phoneNumberHome,
      phoneWork: this.data.phoneNumberWork,
      employmentStatus: this.data.employmentStatus,
      diagnosisOrMainComplaint: this.data.diagnosisOrCardinalSymptom,
      history: this.data.medicalHisoryCurrentIllness,
      currentIllness: this.data.medicalHisoryCurrentIllness,
      investigationsAndTreatment: this.data.medicalHisoryCurrentIllness,
      reasonForReferral: this.data.medicalHisoryCurrentIllness,
      sendingDoctorResponsibleForAftercare: typeof this.data.sendingDoctorResponsibleForAftercare === 'boolean' ? this.data.sendingDoctorResponsibleForAftercare : null,
      needsFinalStatement: this.data.referringPhysicianRequiresFinalReport == "yes" ? true : false,
      attachedRtgsOrReports: this.data.patientBringsAttaches == "x-rays/reports" ? true : false,
      attachedLabResults: this.data.patientBringsAttaches == "labResults" ? true : false,
      attachedOther: this.data.patientBringsAttaches == "other" ? this.data.patientBringsAttachesOtherDesc : "",
      referringDoctorNameAndSVNumber: this.data.referringPhysicianSignature,
      referringDoctorAddressAndPhone: this.data.referringPhysicianAddress,
      specializedCare: this.data.specializedLevelHospitalCare == "yes" ? true : false,
      careLevelGroup: this.data.careLevelGroup,
      chiefPhysicianConfirmation: this.data.chiefPhysicianApproval,
      receivingUrgencyClass: "string",
      targetTreatmentTime: "string",
      receivingDate: "1982-07-25T08:15:08.705Z",
      receivingDoctorSignature: "string",
      receivingHospitalList: this.data.hospital,
      receivingPhone: this.data.phoneNumber
    }

    this.patientService.savePatientReferral(tempData).subscribe({
      next: (data) => {
        console.log("save referral data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error saving referral data:', error);
        this.showErrorMessage(error);
      }
    });
  }
} 