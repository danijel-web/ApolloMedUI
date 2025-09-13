import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AddDiagnosisModalComponent } from '../modal/add-diagnosis/add-diagnosis-modal.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-medical-certificate-d',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, AddDiagnosisModalComponent, TranslateModule],
  templateUrl: './medical-certificate-d.component.html',
  styleUrls: ['./medical-certificate-d.component.css']
})
export class MedicalCertificateDComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Input() dontShowMedicationListWidth: string;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  showAddDiagnosisModal = false;

  delayedDisplayError = false;
  parentPersonalIdError = false;
  parentFirstNameError = false;
  parentLastNameError = false;
  guardianPersonalIdError = false;
  guardianFirstNameError = false;
  guardianLastNameError = false;
  theChildHasADiseaseIllnessOrInjuryError = false;
  theChildIllnessIsRapidlyProgressingError = false;
  anyOtherRelevantRemarksError = false;
  contactPersonFirstNameError = false;
  contactPersonLastNameError = false;
  contactPersonEmailAddressError = false;
  contactPersonPhoneNumberError = false;
  placeOfSignatureError = false;

  contactPersonEmailAddressErrorMessage = '';
  contactPersonPhoneNumberErrorMessage = '';
  parentPersonalIdErrorMessage = '';
  guardianPersonalIdErrorMessage = '';


  emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  phoneNumberPattern = /^\+?[0-9]{7,15}$/;

  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

 
  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  sortByDate() {
    this.data.diagnoses.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.data.sortAsc ? dateA - dateB : dateB - dateA;
    });
    this.data.sortAsc = !this.data.sortAsc;
  }

  openAddDiagnosisModal() {
    this.showAddDiagnosisModal = true;
  }

  closeAddDiagnosisModal() {
    this.showAddDiagnosisModal = false;
  }

  onAddDiagnosis(newDiagnosis: { icdText: string, icdCode: string, date: string }) {
    this.data.diagnoses = [
      ...this.data.diagnoses,
      {
        icdText: newDiagnosis.icdText,
        icdCode: newDiagnosis.icdCode,
        date: newDiagnosis.date
      }
    ];
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  isSevenDigitNumber(input: string) {
    return /^\d{7}$/.test(input);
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
    this.delayedDisplayError = !this.data.delayedDisplayToPatient;
    if (!this.data.parentPersonalId) {
      this.parentPersonalIdError = true;
      this.parentPersonalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.parentPersonalId)) {
      this.parentPersonalIdError = true;
      this.parentPersonalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.parentPersonalIdError = false;
      this.parentPersonalIdErrorMessage = '';
    }
    this.parentFirstNameError = !this.data.parentFirstName;
    this.parentLastNameError = !this.data.parentLastName;

    if (!this.data.guardianPersonalId) {
      this.guardianPersonalIdError = true;
      this.guardianPersonalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.guardianPersonalId)) {
      this.guardianPersonalIdError = true;
      this.guardianPersonalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.guardianPersonalIdError = false;
      this.guardianPersonalIdErrorMessage = '';
    }
    this.guardianFirstNameError = !this.data.guardianFirstName;
    this.guardianLastNameError = !this.data.guardianLastName;

    this.theChildHasADiseaseIllnessOrInjuryError = !this.data.theChildHasADiseaseIllnessOrInjury;
    this.theChildIllnessIsRapidlyProgressingError = !this.data.theChildIllnessIsRapidlyProgressing;
    this.anyOtherRelevantRemarksError = !this.data.anyOtherRelevantRemarks;
    this.contactPersonFirstNameError = !this.data.contactPersonFirstName;
    this.contactPersonLastNameError = !this.data.contactPersonLastName;
    
    if (!this.data.contactPersonEmailAddress) {
      this.contactPersonEmailAddressError = true;
      this.contactPersonEmailAddressErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.emailPattern.test(this.data.contactPersonEmailAddress)) {
      this.contactPersonEmailAddressError = true;
      this.contactPersonEmailAddressErrorMessage = 'INVALID_INPUT';
    } else {
      this.contactPersonEmailAddressError = false;
      this.contactPersonEmailAddressErrorMessage = '';
    }

    if (!this.data.contactPersonPhoneNumber) {
      this.contactPersonPhoneNumberError = true;  
      this.contactPersonPhoneNumberErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.phoneNumberPattern.test(this.data.contactPersonPhoneNumber)) {
      this.contactPersonPhoneNumberError = true;
      this.contactPersonPhoneNumberErrorMessage = 'INVALID_INPUT';
    } else {
      this.contactPersonPhoneNumberError = false;
      this.contactPersonPhoneNumberErrorMessage = '';
    }

    this.placeOfSignatureError = !this.data.placeOfSignature;

    if (
      this.delayedDisplayError ||
      this.parentPersonalIdError ||
      this.parentFirstNameError ||
      this.parentLastNameError ||
      this.guardianPersonalIdError ||
      this.guardianFirstNameError ||
      this.guardianLastNameError ||
      this.theChildHasADiseaseIllnessOrInjuryError ||
      this.theChildIllnessIsRapidlyProgressingError ||
      this.anyOtherRelevantRemarksError ||
      this.contactPersonFirstNameError ||
      this.contactPersonLastNameError ||
      this.contactPersonEmailAddressError ||
      this.contactPersonPhoneNumberError ||
      this.placeOfSignatureError
    ) {
      return;
    }
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }
 } 