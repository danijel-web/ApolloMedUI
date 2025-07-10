import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-certificate-a',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppDatePickerComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-a.component.html',
  styleUrls: ['./medical-certificate-a.component.css']
})
export class MedicalCertificateAComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  delayedDisplayOptions : string [] = [ 'No delay', 'Other' ];
  delayedDisplay: string = '';
  sicknessAllowance: boolean = false;
  possibilityOfContinuingToWork: boolean = false;
  infectiousDiseaseAllowance: boolean = false;
  surrenderAllowance: boolean = false;
  other: boolean = false;
  personalId: string = '';
  name: string = '';
  currentJobTitle: string = '';
  profession: string = '';
  mainEmployer: string = '';
  mostSignificantDisease: string = '';
  workAccident: boolean = false;
  trafficAccident: boolean = false;
  leisureAccident: boolean = false;
  otherAccident: boolean = false;
  occupationalDisease: boolean = false;
  organOrTissueDonation: boolean = false;
  partialSicknessAllowance: boolean = false;
  mostSignificantDiseaseOptions: string[] = [
    'Arthritis',
    'Asthma',
    'Cancer',
    'Diabetes',
    'Heart disease'];
  startAbsence: string = '';
  endAbsence: string = '';
  startQuarantine: string = '';
  endQuarantine: string = '';
  startIsolation: string = '';
  endIsolation: string = '';
  startDisability: string = '';
  endDisability: string = '';
  dateOnDoctorDiagnosedDisability: string = '';
  preventPartialSickLeave: string = '';
  rehabilitationAssessment: string = '';
  legalRehabilitation: string = '';
  vocationalRehabilitation: string = '';
  rehabilitationNeedOptions: string[] = [
    'Rehabilitation assessment',
    'Legal rehabilitation',
    'Vocational rehabilitation'
  ];
  rehabilitationNeed: string = '';
  moreInformation: string = '';
  place: string = '';
  time: string = '';
  nameOfSignatory: string = '';
  isolationId: string = '';
  specialty: string = '';
  telephoneNumber: string = '';
  placeOfBusiness: string = '';

  onCloseSidebar() {
    this.closeSidebar.emit();
  }
}
 