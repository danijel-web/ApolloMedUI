import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppDatePickerComponent, AppAutocompleteSelectComponent, TranslateModule],
  templateUrl: './create-prescription.component.html',
  styleUrls: ['./create-prescription.component.css']
})
export class CreatePrescriptionComponent implements OnInit {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() saveCreatePrescription = new EventEmitter<any>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  identificationMethodError = false;
  additionalExplanationError = false;
  activeIngredientError = false;
  purposeOfMedicationError = false;
  entryMethodError = false;
  dosageInstructionsError = false;
  packageSizeError = false;
  numberOfPackagesError = false;
  iterationError = false;
  medicationStartDateError = false;
  expirationDateError = false;
  messageToPharmacyError = false;
  reasonForTreatmentDescError = false;

  expirationDateErrorMessage = '';
  medicationStartDateErrorMessage = '';
  numberOfPackagesErrorMessage = '';

  screenWidth: number;

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit(this.data);
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  isValidNumber(input: string) {
    const num = Number(input);
    return !isNaN(num) && num >= 1 && num <= 99;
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

  onSave() {
    this.identificationMethodError = !this.data.identificationMethod || this.data.identificationMethod.toString().trim() === '';
    this.additionalExplanationError = !this.data.additionalExplanation || this.data.additionalExplanation.toString().trim() === '';
    this.activeIngredientError = !this.data.activeIngredient || this.data.activeIngredient.toString().trim() === '';
    this.purposeOfMedicationError = !this.data.purposeOfMedication || this.data.purposeOfMedication.toString().trim() === '';
    this.entryMethodError = !this.data.entryMethod || this.data.entryMethod.toString().trim() === '';
    this.dosageInstructionsError = !this.data.dosageInstructions || this.data.dosageInstructions.toString().trim() === '';
    this.packageSizeError = !this.data.packageSize || this.data.packageSize.toString().trim() === '';
    
    if (!this.data.numberOfPackages) {
      this.numberOfPackagesError = true;
      this.numberOfPackagesErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidNumber(this.data.numberOfPackages)) {
      this.numberOfPackagesError = true;
      this.numberOfPackagesErrorMessage = 'INVALID_INPUT';
    } else {
      this.numberOfPackagesError = false;
      this.numberOfPackagesErrorMessage = '';
    }

    this.iterationError = !this.data.iteration || this.data.iteration.toString().trim() === '';
    
    if (!this.data.medicationStartDate) {
      this.medicationStartDateError = true;
      this.medicationStartDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.medicationStartDate)) {
      this.medicationStartDateError = true;
      this.medicationStartDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.medicationStartDateError = false;
      this.medicationStartDateErrorMessage = '';
    }

    if (!this.data.expirationDate) {
      this.expirationDateError = true;
      this.expirationDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.expirationDate)) {
      this.expirationDateError = true;
      this.expirationDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.expirationDateError = false;
      this.expirationDateErrorMessage = '';
    }

    this.messageToPharmacyError = !this.data.messageToPharmacy || this.data.messageToPharmacy.toString().trim() === '';
    this.reasonForTreatmentDescError = this.data.reasonForTreatment === 'other' && (!this.data.reasonForTreatmentDesc || this.data.reasonForTreatmentDesc.toString().trim() === '');

    if (
      this.identificationMethodError ||
      this.additionalExplanationError ||
      this.activeIngredientError ||
      this.purposeOfMedicationError ||
      this.entryMethodError ||
      this.dosageInstructionsError ||
      this.packageSizeError ||
      this.numberOfPackagesError ||
      this.iterationError ||
      this.medicationStartDateError ||
      this.expirationDateError ||
      this.messageToPharmacyError ||
      this.reasonForTreatmentDescError
    ) {
      return;
    }
   console.log("save action go");
   this.showSuccessMessage();
   this.closeSidebar.emit();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }
} 