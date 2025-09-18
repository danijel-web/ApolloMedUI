import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../components/app-select/app-select.component';
import { AppAutocompleteSelectComponent } from '../../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { PatientService } from '../../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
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

  constructor(
    private urlRoute: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService
  ) { }

  patientId: string | null = null;
  eventId: string | null = null;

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

  ngOnInit(): void {
    this.patientId = this.urlRoute.snapshot.paramMap.get('patientId');
    this.eventId = this.urlRoute.snapshot.paramMap.get('eventId') ? this.urlRoute.snapshot.paramMap.get('eventId') : '';
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['editMedicine'] && this.editMedicine) {
      this.medicine = this.editMedicine.medicine || '';
      this.tablet = this.editMedicine.tablet || this.editMedicine.table || '';
      this.dose = this.editMedicine.dose || this.editMedicine.year || '';
      this.route = this.editMedicine.route || '';
      this.status = this.editMedicine.status || '';
      this.color = this.editMedicine.color || '#00ff00';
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
      this.color = '#00ff00';
      this.annosraja = 50;
      this.checked = false;
      this.identificationMethod = '';
      this.additionalExplanation = '';
    }
  }

  closeModal() {
    this.close.emit();
    this.showWarningMessage();
  }

  isValidNumber(input: string) {
    const num = Number(input);
    return !isNaN(num) && num >= 1 && num <= 99;
  }

  private showSuccessMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
    const title = this.translationService['translate'].instant('SUCCESS');
    this.toastr.success(message, title, {
      timeOut: 1500,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  private showWarningMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_AS_DRAFT!');
    const title = this.translationService['translate'].instant('WARNING');
    this.toastr.warning(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  private showErrorMessage(error: any) {
    const message = this.translationService['translate'].instant('FAILED_TO_SAVE_DATA!');
    const title = this.translationService['translate'].instant('ERROR');
    this.toastr.error(message, title, {
      timeOut: 5000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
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

    var tempData = {
      patientId: "69d6bf03-30b1-4029-af8c-472ea7b0ddb1",
      prescribedByPractitionerId: "ed09aecd-d1e1-49c3-9f6e-ec56b5c798af",
      appointmentId: this.eventId,
      medicine: this.medicine,
      tablet: this.tablet,
      dose: this.dose,
      route: this.route,
      doseLimit: "string",
      status:this.status,
      patientSOTU: "string",
      identificationMethod: this.identificationMethod,
      additionalExplanation: this.additionalExplanation
    }

    this.patientService.savePatientMedication(tempData).subscribe({
      next: (data) => {
        console.log("save patient medication data successfully", data);
        this.showSuccessMessage();
        setTimeout(() => {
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
        }, 1500);
      },
      error: (error) => {
        console.error('Error saving patient medication data:', error);
        this.showErrorMessage(error);
      }
    });

    
  }
}
