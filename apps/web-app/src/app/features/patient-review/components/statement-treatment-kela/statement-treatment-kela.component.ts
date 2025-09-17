import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-statement-treatment-kela',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule],
  templateUrl: './statement-treatment-kela.component.html',
  styleUrls: ['./statement-treatment-kela.component.css']
})
export class StatementTreatmentKelaComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  patientNameError = false;
  personalIdError = false;
  nameOfTheExaminingUnit1Error = false;
  totalCostsError = false;
  totalCostsErrorMessage = '';
  totalReimbursementsError = false;
  totalReimbursementsErrorMessage = '';
  nameOfTheExaminingUnit2Error = false;
  patientCoPaymentShareError = false;
  patientCoPaymentShareErrorMessage = '';
  placeAndTimeSignatureError = false;
  placeAndTheTimeNameError = false;
  firstItemCol1Error = false;
  firstItemCol2Error = false;
  firstItemCol4Error = false;
  firstItemCol5Error = false;

  personalIdErrorMessage = '';

  screenWidth: number;

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  private isEmpty(value: any): boolean {
    return value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
  }

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  checkDateError(index: number, value: string) {
    if (index === 0) {
      if (this.isEmpty(value)) {
        return true;
      } else if (!this.isValidDate(value)) {
        return true;
      } else {
        return false;
      }
    } else {
      if (this.isEmpty(value)) {
        return false;
      } else if (!this.isValidDate(value)) {
        return true;
      } else {
        return false;
      }
    }
  }

  showDateErrorMessage(index: number, value: string) {
    if (index === 0) {
      if (this.isEmpty(value)) {
        return 'VALUE_IS_REQUIRED';
      } else if (!this.isValidDate(value)) {
        return 'INVALID_INPUT';
      } else {
        return '';
      }
    } else {
      if (this.isEmpty(value)) {
        return '';
      } else if (!this.isValidDate(value)) {
        return 'INVALID_INPUT';
      } else {
        return '';
      }
    }
  }

  isSevenDigitNumber(input: string) {
    return /^\d{7}$/.test(input);
  }
  
  onSaveClick() {
    this.patientNameError = this.isEmpty(this.data.patientName);

    if (!this.data.personalId) {
      this.personalIdError = true;
      this.personalIdErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isSevenDigitNumber(this.data.personalId)) {
      this.personalIdError = true;
      this.personalIdErrorMessage = 'INVALID_INPUT';
    } else {
      this.personalIdError = false;
      this.personalIdErrorMessage = '';
    } 

    this.nameOfTheExaminingUnit1Error = this.isEmpty(this.data.nameOfTheExaminingUnit1);
    // Validate totalCosts: must not be empty and must be a valid number
    if (this.isEmpty(this.data.totalCosts)) {
      this.totalCostsError = true;
      this.totalCostsErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (isNaN(Number(this.data.totalCosts))) {
      this.totalCostsError = true;
      this.totalCostsErrorMessage = 'INVALID_INPUT';
    } else {
      this.totalCostsError = false;
      this.totalCostsErrorMessage = '';
    }
    // Validate totalReimbursements: must not be empty and must be a valid number
    if (this.isEmpty(this.data.totalReimbursements)) {
      this.totalReimbursementsError = true;
      this.totalReimbursementsErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (isNaN(Number(this.data.totalReimbursements))) {
      this.totalReimbursementsError = true;
      this.totalReimbursementsErrorMessage = 'INVALID_INPUT';
    } else {
      this.totalReimbursementsError = false;
      this.totalReimbursementsErrorMessage = '';
    }
    // Validate patientCoPaymentShare: must not be empty and must be a valid number
    if (this.isEmpty(this.data.patientCoPaymentShare)) {
      this.patientCoPaymentShareError = true;
      this.patientCoPaymentShareErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (isNaN(Number(this.data.patientCoPaymentShare))) {
      this.patientCoPaymentShareError = true;
      this.patientCoPaymentShareErrorMessage = 'INVALID_INPUT';
    } else {
      this.patientCoPaymentShareError = false;
      this.patientCoPaymentShareErrorMessage = '';
    }
    this.nameOfTheExaminingUnit2Error = this.isEmpty(this.data.nameOfTheExaminingUnit2);
    this.placeAndTimeSignatureError = this.isEmpty(this.data.placeAndTimeSignature);
    this.placeAndTheTimeNameError = this.isEmpty(this.data.placeAndTheTimeName);

    this.firstItemCol1Error = this.isEmpty(this.data.fiveData[0].col1);
    this.firstItemCol2Error = this.isEmpty(this.data.fiveData[0].col2);
    this.firstItemCol4Error = this.isEmpty(this.data.fiveData[0].col4);
    this.firstItemCol5Error = this.isEmpty(this.data.fiveData[0].col5);

    if (
      this.patientNameError ||
      this.personalIdError ||
      this.nameOfTheExaminingUnit1Error ||
      this.totalCostsError ||
      this.totalReimbursementsError ||
      this.nameOfTheExaminingUnit2Error ||
      this.patientCoPaymentShareError ||
      this.placeAndTimeSignatureError ||
      this.placeAndTheTimeNameError ||
      this.firstItemCol1Error ||
      this.firstItemCol2Error ||
      this.firstItemCol4Error ||
      this.firstItemCol5Error
    ) {
      return;
    }
    console.log("save action go")
  }
} 