import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';

@Component({
  selector: 'app-way-you-go',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent],
  templateUrl: './way-you-go.component.html',
  styleUrls: ['./way-you-go.component.css']
})
export class WayYouGoComponent {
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
  referringDoctor : string = '';
  referringDoctorCantProvide : string = '';
  patientBringsAttaches : string = '';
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