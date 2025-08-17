import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input } from '@angular/core';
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
  styleUrls: ['./medical-certificate-a.component.css'],
})
export class MedicalCertificateAComponent {
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Output() closeSidebar = new EventEmitter<void>();

  // Error state for required fields
  delayedDisplayError = false;
  currentJobRoleError = false;
  occupationError = false;
  primaryEmployerError = false;
  mainIllnessInjuryError = false;
  startAbsenceFromWorkError = false;
  endAbsenceFromWorkError = false;
  startQuarantineError = false;
  endQuarantineError = false;
  startIsolationError = false;
  endIsolationError = false;
  startUnableToWorkError = false;
  endUnableToWorkError = false;
  dateWhenTheDoctorDiagnosedError = false;
  partTimeWork_40_60Error = false;
  rehabilitationNeedError = false;
  additionalInformationError = false;
  placeError = false;
  telephoneNumberError = false;

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onSaveClick() {
    this.delayedDisplayError = !this.data.delayedDisplay;
    this.currentJobRoleError = !this.data.currentJobRole || this.data.currentJobRole.trim() === '';
    this.occupationError = !this.data.occupation || this.data.occupation.trim() === '';
    this.primaryEmployerError = !this.data.primaryEmployer || this.data.primaryEmployer.trim() === '';
    this.mainIllnessInjuryError = !this.data.mainIllnessInjury;
    this.startAbsenceFromWorkError = !this.data.startAbsenceFromWork || this.data.startAbsenceFromWork.trim() === '';
    this.endAbsenceFromWorkError = !this.data.endAbsenceFromWork || this.data.endAbsenceFromWork.trim() === '';
    this.startQuarantineError = !this.data.startQuarantine || this.data.startQuarantine.trim() === '';
    this.endQuarantineError = !this.data.endQuarantine || this.data.endQuarantine.trim() === '';
    this.startIsolationError = !this.data.startIsolation || this.data.startIsolation.trim() === '';
    this.endIsolationError = !this.data.endIsolation || this.data.endIsolation.trim() === '';
    this.startUnableToWorkError = !this.data.startUnableToWork;
    this.endUnableToWorkError = !this.data.endUnableToWork;
    this.dateWhenTheDoctorDiagnosedError = !this.data.dateWhenTheDoctorDiagnosed;
    this.partTimeWork_40_60Error = !this.data.partTimeWork_40_60 || this.data.partTimeWork_40_60.trim() === '';
    this.rehabilitationNeedError = !this.data.rehabilitationNeed;
    this.additionalInformationError = !this.data.additionalInformation || this.data.additionalInformation.trim() === '';
    this.placeError = !this.data.place || this.data.place.trim() === '';
    this.telephoneNumberError = !this.data.telephoneNumber || this.data.telephoneNumber.trim() === '';
    if (
      this.delayedDisplayError ||
      this.currentJobRoleError ||
      this.occupationError ||
      this.primaryEmployerError ||
      this.mainIllnessInjuryError ||
      this.startAbsenceFromWorkError ||
      this.endAbsenceFromWorkError ||
      this.startQuarantineError ||
      this.endQuarantineError ||
      this.startIsolationError ||
      this.endIsolationError ||
      this.startUnableToWorkError ||
      this.endUnableToWorkError ||
      this.dateWhenTheDoctorDiagnosedError ||
      this.partTimeWork_40_60Error ||
      this.rehabilitationNeedError ||
      this.additionalInformationError ||
      this.placeError ||
      this.telephoneNumberError
    ) {
      return;
    }
    console.log(this.data);
  }

}
 