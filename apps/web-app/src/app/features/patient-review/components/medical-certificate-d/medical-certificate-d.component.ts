import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AddDiagnosisModalComponent } from '../modal/add-diagnosis/add-diagnosis-modal.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-certificate-d',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, AddDiagnosisModalComponent, TranslateModule],
  templateUrl: './medical-certificate-d.component.html',
  styleUrls: ['./medical-certificate-d.component.css']
})
export class MedicalCertificateDComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  showAddDiagnosisModal = false;

  delayedPresentationOptions: string[] = [
    'No delay',
    'Other'
  ];
  delayedPresentation: string = '';
  name: string = '';
  age: string = '';
  personalIdentificationNumber: string = '';
  parentPersonalId: string = '';
  parentFirstName: string = '';
  parentLastName: string = '';
  guardianPersonalId: string = '';
  guardianFirstName: string = '';
  guardianLastName: string = '';

  inHospital: boolean = false;
  outPatientClinic: boolean = false;
  homeCareRelatedHospital: boolean = false;
  homeCareIncludesTrialPeriod: boolean = false;
  childRehabilitation: boolean = false;
  leukemia: boolean = false;
  malignantTumor: boolean = false;
  severeHeartFailure: boolean = false;
  seriousAccident: boolean = false;
  severeBurn: boolean = false;
  severeMentalDisorder: boolean = false;
  severeIntellectualDisability: boolean = false;
  severeNeurologicalDisorder: boolean = false;
  severeLungDisease: boolean = false;
  severeRheumatoidArthritis: boolean = false;
  difficultToControlDiabetes: boolean = false;
  otherInjury: string = '';
  illnessRapidlyDeveloping: string = '';
  specificTherapeuticReason: boolean = false;
  compellingMedicalReason: boolean = false;
  possibleOtherThings: string = '';
  contactPersonFirstName: string = '';
  contactPersonLastName: string = '';
  contactPersonEmailAddress: string = '';
  contactPersonPhoneNumber: string = '';
  signaturePlace: string = '';
  signingTime: string = '';
  signatoryName: string = '';
  signatoryIdentificationCode: string = '';
  post: string = '';
  nursingUnit: string = '';
  telephoneNumber: string = '';
  medicalSpecialty: string = '';
  specialistDoctorSpecialty: string = '';
  

  diagnoses = [
    { icdText: 'Type 2 Diabetes Mellitus', icdCode: 'E11', date: '2022-03-15' },
    { icdText: 'Essential Hypertension', icdCode: 'I10', date: '2021-11-02' },
    { icdText: 'Acute Bronchitis', icdCode: 'J20', date: '2023-01-20' }
  ];
  sortAsc: boolean = true;

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  sortByDate() {
    this.diagnoses.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.sortAsc ? dateA - dateB : dateB - dateA;
    });
    this.sortAsc = !this.sortAsc;
  }

  openAddDiagnosisModal() {
    this.showAddDiagnosisModal = true;
  }

  closeAddDiagnosisModal() {
    this.showAddDiagnosisModal = false;
  }

  onAddDiagnosis(newDiagnosis: { icdText: string, icdCode: string, date: string }) {
    this.diagnoses = [
      ...this.diagnoses,
      {
        icdText: newDiagnosis.icdText,
        icdCode: newDiagnosis.icdCode,
        date: newDiagnosis.date
      }
    ];
  }
} 