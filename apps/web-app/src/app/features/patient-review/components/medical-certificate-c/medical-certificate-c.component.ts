import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-medical-certificate-c',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent],
  templateUrl: './medical-certificate-c.component.html',
  styleUrls: ['./medical-certificate-c.component.css']
})
export class MedicalCertificateCComponent {
  @Output() closeSidebar = new EventEmitter<void>();

  personalNumber: string = '';
  names: string = '';
  localAddress: string = '';
  postalCode: string = '';
  postalTown: string = '';
  guardianName: string = '';
  diseasePriority: string = '';
  injuryLimitDailyLife: string = '';
  injuryLimitStartDate: string = '';
  greaterStrainAndDependency: string = '';
  greaterStrainAndDependencyReason: string = '';
  initialStagesAndDevelopment: string = '';
  previousExaminationsResult: string = '';
  currentSymptoms: string = '';
  mentalStateAndMemory: string = '';
  variousTestResults: string = '';
  clinical: string = '';
  examination: string = '';
  date: string = '';
  weight: string = '';
  height: string = '';
  movingAroundIndoors: string = '';
  dressing: string = '';
  personalToileting: string = '';
  eatingCooking: string = '';
  intrectingWithOtherPeople: string = '';
  rememberingThingsAndSeeing: string = '';
  takingMedication: string = '';
  outSideHomeActivities: string = '';
  selfAccessWheelchair: boolean = false;
  assistedWheelchair: boolean = false;
  walkingFrame: boolean = false;
  cruises: boolean = false;
  other: boolean = false;
  needAssistiveDevices: string = '';
  separateAttachment: string = '';
  examinationProcedures: string = '';
  medicationsInUse: string = '';
  functionImpaired: string = '';
  temporarily: string = '';
  forNow: string = '';
  greaterStrainAndDependencyFor16: string = '';
  greaterStrainTemporarily: string = '';
  greaterStrainForNow: string = '';
  needGuidance: string = '';
  needGuidanceReason: string = '';
  howOften: string = '';
  prognosisDisease: string = '';
  additionalInformation: string = '';
  dayDoctor: string = '';
  doctor: string = '';
  dayNurse: string = '';
  nurse: string = '';
  healthcareUnitPrepared: string = '';
  applicantAgree: string = '';

  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 