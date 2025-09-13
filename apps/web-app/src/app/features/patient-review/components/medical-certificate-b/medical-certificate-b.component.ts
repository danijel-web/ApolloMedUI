import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-medical-certificate-b',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-b.component.html',
  styleUrls: ['./medical-certificate-b.component.css']
})
export class MedicalCertificateBComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService

  ) {}

  delayedDisplayError = false;
  patientNativeLanguageError = false;
  patientServiceLanguageError = false;
  placeError = false;
  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  onWorkAbilityChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.workAbility = checked;
    this.data.partialSicknessAllowance = checked;
    this.data.sicknessAllowance = checked;
    this.data.rehabilitationAllowance = checked;
    this.data.partialRehabilitationAllowance = checked;
    this.data.careerPension = checked;
    this.data.statutoryOccupationalHealthStatement = checked;
    this.data.otherBoardStatement = checked;
    this.onFieldChange();
  }

  updateWorkAbility() {
    const allChecked =
      this.data.partialSicknessAllowance &&
      this.data.sicknessAllowance &&
      this.data.rehabilitationAllowance &&
      this.data.partialRehabilitationAllowance &&
      this.data.careerPension &&
      this.data.statutoryOccupationalHealthStatement &&
      this.data.otherBoardStatement;
    this.data.workAbility = allChecked;
    this.onFieldChange();
  }

  updateRehabilitation() {
    const allChecked =
      this.data.medicalRehabilitation &&
      this.data.rehabilitationPsychotherapy &&
      this.data.vocationalRehabilitation &&
      this.data.youngPersonRehabilitation;
    this.data.rehabilitation = allChecked;
    this.onFieldChange();
  }

  onRehabilitationChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.rehabilitation = checked;
    this.data.medicalRehabilitation = checked;
    this.data.rehabilitationPsychotherapy = checked;
    this.data.vocationalRehabilitation = checked;
    this.data.youngPersonRehabilitation = checked;
    this.onFieldChange();
  }

  updateMedicines() {
    this.data.medications = this.data.reimbursementRightsForMedications;
    this.onFieldChange();

  }

  onMedicationsChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.reimbursementRightsForMedications = checked;
    this.data.medications = checked;
    this.onFieldChange();

  }

  updateOtherPurpose() {
    this.data.otherPurpose = this.data.statementForAnotherPurposes;
    this.onFieldChange();
  }

  onOtherPurposeChange(event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    this.data.statementForAnotherPurposes = checked;
    this.data.otherPurpose = checked;
    this.onFieldChange();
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
    this.patientNativeLanguageError = !this.data.patientNativeLanguage;
    this.patientServiceLanguageError = !this.data.patientServiceLanguage;
    this.placeError = !this.data.place || this.data.place.trim() === '';
    if (
      this.delayedDisplayError ||
      this.patientNativeLanguageError ||
      this.patientServiceLanguageError ||
      this.placeError
    ) {
      return;
    }
    // Save logic here
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }

} 
