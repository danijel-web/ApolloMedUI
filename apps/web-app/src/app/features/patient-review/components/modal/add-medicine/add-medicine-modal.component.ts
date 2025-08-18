import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../components/app-select/app-select.component';
import { AppAutocompleteSelectComponent } from '../../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
@Component({
  selector: 'app-add-medicine-modal',
  templateUrl: './add-medicine-modal.component.html',
  styleUrls: ['./add-medicine-modal.component.css'],
  imports: [TranslateModule, CommonModule, FormsModule, MatIconModule, AppInputComponent, AppSelectComponent, AppAutocompleteSelectComponent]
})
export class AddMedicineModalComponent implements OnChanges {
  @Input() patient: any;
  @Input() editMedicine: any = null;
  @Input() isEdit: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() saveMedicine = new EventEmitter<any>();


  identificationMethod: string = '';
  identificationMethodOptions: string[] = ['Personal identification Number', 'Driver\'s license', 'Passport'];
  additionalExplanation: string = '';

  identificationMethodError: boolean = false;
  additionalExplanationError: boolean = false;
  medicineError: boolean = false;
  tabletError: boolean = false;
  doseError: boolean = false;
  routeError: boolean = false;
  statusError: boolean = false;

  medicineOptions: string[] = [
    'Aspirin',
    'Paracetamol',
    'Ibuprofen',
    'Amoxicillin',
    'Metformin'
  ];
  medicine: string = '';

  tablet: string = '';
  dose: string = '';
  route: string = '';
  status: string = '';

  color: string = '#0880EA';
  annosraja: number = 50;
  checked: boolean = false;

  doseErrorMessage: string = '';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['editMedicine'] && this.editMedicine) {
      this.medicine = this.editMedicine.medicine || '';
      this.tablet = this.editMedicine.tablet || this.editMedicine.table || '';
      this.dose = this.editMedicine.dose || this.editMedicine.year || '';
      this.route = this.editMedicine.route || '';
      this.status = this.editMedicine.status || '';
      this.color = this.editMedicine.color || '#0880EA';
      this.annosraja = this.editMedicine.annosraja || 50;
      this.checked = this.editMedicine.checked || false;
      this.identificationMethod = this.editMedicine.identificationMethod || '';
      this.additionalExplanation = this.editMedicine.additionalExplanation || '';
    } else if (changes['editMedicine'] && !this.editMedicine) {
      // Reset fields if editMedicine is cleared
      this.medicine = '';
      this.tablet = '';
      this.dose = '';
      this.route = '';
      this.status = '';
      this.color = '#0880EA';
      this.annosraja = 50;
      this.checked = false;
      this.identificationMethod = '';
      this.additionalExplanation = '';
    }
  }

  closeModal() {
    this.close.emit();
  }

  isValidNumber(input: string) {
    const num = Number(input);
    return !isNaN(num) && num >= 1 && num <= 99;
  }

  save() {
    this.identificationMethodError = !this.identificationMethod || this.identificationMethod.trim() === '';
    this.additionalExplanationError = !this.additionalExplanation || this.additionalExplanation.trim() === '';
    this.medicineError = !this.medicine || this.medicine.trim() === '';
    this.tabletError = !this.tablet || this.tablet.trim() === '';
    
    if (!this.dose) {
      this.doseError = true;
      this.doseErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidNumber(this.dose)) {
      this.doseError = true;
      this.doseErrorMessage = 'VALUE_MUST_BE_BETWEEN_1_AND_99';
    } else {
      this.doseError = false;
      this.doseErrorMessage = '';
    }

    this.routeError = !this.route || this.route.trim() === '';
    this.statusError = !this.status || this.status.trim() === '';

    if (
      this.identificationMethodError ||
      this.additionalExplanationError ||
      this.medicineError ||
      this.tabletError ||
      this.doseError ||
      this.routeError ||
      this.statusError
    ) {
      return;
    }

    this.saveMedicine.emit({
      medicine: this.medicine,
      tablet: this.tablet,
      year: this.dose, // 'year' is used as dosage in the table
      route: this.route,
      status: this.status,
      color: this.color,
      annosraja: this.annosraja,
      checked: this.checked,
      identificationMethod: this.identificationMethod,
      additionalExplanation: this.additionalExplanation
    });
  }
}
