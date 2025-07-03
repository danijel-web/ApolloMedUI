import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-medical-certificate-b',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent],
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
} 