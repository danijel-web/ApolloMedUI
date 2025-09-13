import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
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

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  phoneNumberPattern = /^\+?[0-9]{7,15}$/;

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

  startAbsenceFromWorkErrorMessage = '';
  endAbsenceFromWorkErrorMessage = '';
  startQuarantineErrorMessage = '';
  endQuarantineErrorMessage = '';
  startIsolationErrorMessage = '';
  endIsolationErrorMessage = '';
  startUnableToWorkErrorMessage = '';
  endUnableToWorkErrorMessage = '';
  dateWhenTheDoctorDiagnosedErrorMessage = '';
  telephoneNumberErrorMessage = '';

  screenWidth: number;

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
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
    this.delayedDisplayError = !this.data.delayedDisplay;
    this.currentJobRoleError = !this.data.currentJobRole || this.data.currentJobRole.trim() === '';
    this.occupationError = !this.data.occupation || this.data.occupation.trim() === '';
    this.primaryEmployerError = !this.data.primaryEmployer || this.data.primaryEmployer.trim() === '';
    this.mainIllnessInjuryError = !this.data.mainIllnessInjury;
    if (!this.data.startAbsenceFromWork) {
      this.startAbsenceFromWorkError = true;
      this.startAbsenceFromWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startAbsenceFromWork)) {
      this.startAbsenceFromWorkError = true;
      this.startAbsenceFromWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.startAbsenceFromWorkError = false;
      this.startAbsenceFromWorkErrorMessage = '';
    }

    if (!this.data.endAbsenceFromWork) {
      this.endAbsenceFromWorkError = true;
      this.endAbsenceFromWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endAbsenceFromWork)) {
      this.endAbsenceFromWorkError = true;
      this.endAbsenceFromWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.endAbsenceFromWorkError = false;
      this.endAbsenceFromWorkErrorMessage = '';
    }

    if (!this.data.startQuarantine) {
      this.startQuarantineError = true;
      this.startQuarantineErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startQuarantine)) {
      this.startQuarantineError = true;
      this.startQuarantineErrorMessage = 'INVALID_INPUT';
    } else {
      this.startQuarantineError = false;
      this.startQuarantineErrorMessage = '';
    }

    if (!this.data.endQuarantine) { 
      this.endQuarantineError = true;
      this.endQuarantineErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endQuarantine)) {
      this.endQuarantineError = true;
      this.endQuarantineErrorMessage = 'INVALID_INPUT';
    } else {
      this.endQuarantineError = false;
      this.endQuarantineErrorMessage = '';
    }

    if (!this.data.startIsolation) {  
      this.startIsolationError = true;
      this.startIsolationErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startIsolation)) {
      this.startIsolationError = true;
      this.startIsolationErrorMessage = 'INVALID_INPUT';
    } else {
      this.startIsolationError = false;
      this.startIsolationErrorMessage = '';
    }

    if (!this.data.endIsolation) {
      this.endIsolationError = true;
      this.endIsolationErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endIsolation)) {
      this.endIsolationError = true;
      this.endIsolationErrorMessage = 'INVALID_INPUT';
    } else {
      this.endIsolationError = false;
      this.endIsolationErrorMessage = '';
    }

    if (!this.data.startUnableToWork) { 
      this.startUnableToWorkError = true;
      this.startUnableToWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startUnableToWork)) {
      this.startUnableToWorkError = true;
      this.startUnableToWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.startUnableToWorkError = false;
      this.startUnableToWorkErrorMessage = '';
    }

    if (!this.data.endUnableToWork) { 
      this.endUnableToWorkError = true;
      this.endUnableToWorkErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.endUnableToWork)) {
      this.endUnableToWorkError = true;
      this.endUnableToWorkErrorMessage = 'INVALID_INPUT';
    } else {
      this.endUnableToWorkError = false;
      this.endUnableToWorkErrorMessage = '';
    }

    if (!this.data.dateWhenTheDoctorDiagnosed) {
      this.dateWhenTheDoctorDiagnosedError = true;
      this.dateWhenTheDoctorDiagnosedErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.dateWhenTheDoctorDiagnosed)) {
      this.dateWhenTheDoctorDiagnosedError = true;
      this.dateWhenTheDoctorDiagnosedErrorMessage = 'INVALID_INPUT';
    } else {
      this.dateWhenTheDoctorDiagnosedError = false;
      this.dateWhenTheDoctorDiagnosedErrorMessage = '';
    }

    this.partTimeWork_40_60Error = !this.data.partTimeWork_40_60 || this.data.partTimeWork_40_60.trim() === '';
    this.rehabilitationNeedError = !this.data.rehabilitationNeed;
    this.additionalInformationError = !this.data.additionalInformation || this.data.additionalInformation.trim() === '';
    this.placeError = !this.data.place || this.data.place.trim() === '';

    if (!this.data.telephoneNumber) {
      this.telephoneNumberError = true;
      this.telephoneNumberErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.telephoneNumber)) {
      this.telephoneNumberError = true;
      this.telephoneNumberErrorMessage = 'INVALID_INPUT';
    } else {
      this.telephoneNumberError = false;
      this.telephoneNumberErrorMessage = '';
    } 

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
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }

}
 