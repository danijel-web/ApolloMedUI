import { Component, Output, EventEmitter } from '@angular/core';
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

  sendingInstitution : string = '';
  date : string = '';
  shipmentArrivalDate : string = '';
  receivingHospital : string = '';
  specialtySent : string = '';
  physicianUrgencyClassification : string = '';
  personalIdentificationNumber : string = '';
  patientNames : string = '';
  presession : string = '';
  patientHomeAddress : string = '';
  postalCode : string = '';
  placeOfPurchase : string = '';
  municipality : string = '';
  homePhoneNumber : string = '';
  work : string = '';
  employed : string = '';
  diagnosisOrCardinalSymptom : string = '';
  bgInfo : string = '';
  referringDoctor : string = 'yes';
  referringDoctorCantProvide : string = '';
  patientBringsAttaches : string = 'x-rays/reports';
  patientBringsAttachesOtherValue : string = '';
  patientBringsAttachesOtherToggle : boolean = false;
  referringPhysicianSignature : string = '';
  referringPhysicianAddress : string = '';
  specialtyMedicalCare : string = '';
  careLevelGroup : string = '';
  chiefMedicalOfficerCertification : string = '';
  selectedHospital : string = '';
  selectHospitals : string[] = ['Hospital 1', 'Hospital 2', 'Hospital 3'];
  telephone : string = '';

  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 