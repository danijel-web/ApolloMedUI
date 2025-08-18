import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { TranslateModule } from '@ngx-translate/core';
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

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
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
    this.personalIdError = !this.data.personalId;
    this.patientLastAndFirstNamesError = !this.data.patientLastAndFirstNames;
    this.occupationError = !this.data.occupation;
    this.patientStreetAddressError = !this.data.patientStreetAddress;
    this.postalCodeError = !this.data.postalCode;
    this.postalCityError = !this.data.postalCity;
    this.homeMunicipalityError = !this.data.homeMunicipality;
    this.phoneNumberHomeError = !this.data.phoneNumberHome;
    this.phoneNumberWorkError = !this.data.phoneNumberWork;
    this.diagnosisOrCardinalSymptomError = !this.data.diagnosisOrCardinalSymptom;
    this.medicalHisoryCurrentIllnessError = !this.data.medicalHisoryCurrentIllness;
    this.referringPhysicianSignatureError = !this.data.referringPhysicianSignature;
    this.referringPhysicianAddressError = !this.data.referringPhysicianAddress;
    this.careLevelGroupError = !this.data.careLevelGroup;
    this.chiefPhysicianApprovalError = !this.data.chiefPhysicianApproval;
    this.hospitalError = !this.data.hospital;
    this.phoneNumberError = !this.data.phoneNumber;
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
    this.saveCreateReferral.emit({ ...this.data });
  }

} 