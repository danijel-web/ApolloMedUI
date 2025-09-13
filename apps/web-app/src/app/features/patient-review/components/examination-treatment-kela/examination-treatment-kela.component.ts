import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
@Component({
  selector: 'app-examination-treatment-kela',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule],
  templateUrl: './examination-treatment-kela.component.html',
  styleUrls: ['./examination-treatment-kela.component.css']
})
export class ExaminationTreatmentKelaComponent implements OnInit {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  screenWidth: number;

  patientNameError = false;
  personalIdError = false;
  nameOfTheExaminingUnit1Error = false;
  totalCostsError = false;
  totalReimbursementsError = false;
  nameOfTheExaminingUnit2Error = false;
  patientCoPaymentShareError = false;
  placeAndTimeSignatureError = false;
  placeAndTheTimeNameError = false;
  firstItemCol1Error = false;
  firstItemCol2Error = false;
  firstItemCol4Error = false;
  firstItemCol5Error = false;

  personalIdErrorMessage = '';

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  private isEmpty(value: any): boolean {
    return value === undefined || value === null || (typeof value === 'string' && value.trim() === '');
  }

  onCloseSidebar() {
    this.showWarningMessage();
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
    this.totalCostsError = this.isEmpty(this.data.totalCosts);
    this.totalReimbursementsError = this.isEmpty(this.data.totalReimbursements);
    this.nameOfTheExaminingUnit2Error = this.isEmpty(this.data.nameOfTheExaminingUnit2);
    this.patientCoPaymentShareError = this.isEmpty(this.data.patientCoPaymentShare);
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
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }
} 