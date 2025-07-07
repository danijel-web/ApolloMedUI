import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-certificate-b',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-b.component.html',
  styleUrls: ['./medical-certificate-b.component.css']
})
export class MedicalCertificateBComponent {
  @Output() closeSidebar = new EventEmitter<void>();

  nativeLanguageOptions: string[] = [
    'Finnish',
    'Swedish',
    'Estonian',
    'Russian',
    'Other'
  ];
  languageOfCommunicationOptions: string[] = [
    'Finnish',
    'Swedish',
    'Estonian',
    'Russian',
    'Other'
  ];
  name: string = '';
  age: string = '';
  personalId: string = '';
  nativeLanguage: string = '';
  languageOfCommunication: string = '';
  delayedDisplayOptions: string[] = [ 'No delay', 'Other' ];
  delayedDisplay: string = '';
  knowHealthPersonally: boolean = false;
  readDocuments: boolean = false;
  dontKnowHealth: boolean = false;
  basedOnRemoteConsultation: boolean = false;
  workAbility: boolean = false;
  partialSicknessAllowance: boolean = false;
  sicknessAllowance: boolean = false;
  rehabilitationAllowance: boolean = false;
  partialRehabilitationAllowance: boolean = false;
  workDisabilityAct: boolean = false;
  occupationalHealthCareStatutoryStatement: boolean = false;
  otherComprehensiveStatement: boolean = false;
  otherPurpose: boolean = false;
  statementForOtherPurposes: boolean = false;
  includeAttachments: boolean = false;
  rehabilitationPlan: boolean = false;
  rehabilitationPlanOther: boolean = false;
  legalRehabilitation: boolean = false;
  vocationalRehabilitation: boolean = false;
  rehabilitationPsychotherapy: boolean = false;
  youthRehabilitation: boolean = false;
  rehabilitation: boolean = false;
  medicines: boolean = false;
  reimbursementForMedicines: boolean = false;
  statementIncludesAttachments: boolean = false;
  time: string = '';
  place: string = '';
  personalizationId: string = '';
  doctorPhoneNumber: string = '';
  specialty: string = '';
  specialistSpecialty: string = '';
  doctorOffice: string = '';
  treatmentUnit: string = '';
  doctorName: string = '';

  
  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onWorkAbilityChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.partialSicknessAllowance = checked;
    this.sicknessAllowance = checked;
    this.rehabilitationAllowance = checked;
    this.partialRehabilitationAllowance = checked;
    this.workDisabilityAct = checked;
    this.occupationalHealthCareStatutoryStatement = checked;
    this.otherComprehensiveStatement = checked;
  }

  updateWorkAbility() {
    this.workAbility = this.partialSicknessAllowance &&
      this.sicknessAllowance &&
      this.rehabilitationAllowance &&
      this.partialRehabilitationAllowance &&
      this.workDisabilityAct &&
      this.occupationalHealthCareStatutoryStatement &&
      this.otherComprehensiveStatement;
  }

  updateRehabilitation() {
    this.rehabilitation = this.legalRehabilitation &&
      this.rehabilitationPsychotherapy &&
      this.vocationalRehabilitation &&
      this.youthRehabilitation;
  }

  onRehabilitationChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.legalRehabilitation = checked;
    this.rehabilitationPsychotherapy = checked;
    this.vocationalRehabilitation = checked;
    this.youthRehabilitation = checked;
  }

  updateMedicines() {
    this.medicines = this.reimbursementForMedicines;
  }

  onReimbursementForMedicinesChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
      this.reimbursementForMedicines = checked;
  }

  updateOtherPurpose() {
    this.otherPurpose = this.statementForOtherPurposes;
  }

  onOtherPurposeChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.statementForOtherPurposes = checked;
  }
} 
