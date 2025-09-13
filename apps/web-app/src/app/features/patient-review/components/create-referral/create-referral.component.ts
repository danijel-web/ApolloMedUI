import { Component, Output, EventEmitter, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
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

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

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