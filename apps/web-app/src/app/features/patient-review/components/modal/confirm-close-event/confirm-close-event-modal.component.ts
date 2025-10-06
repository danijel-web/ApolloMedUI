import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../app-select/app-select.component';
import { PatientService } from '../../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { dummyWorkList, dummyDraftData } from '../../../../../utils/dummy';

@Component({
  selector: 'app-confirm-close-event-modal',
  templateUrl: './confirm-close-event-modal.component.html',
  styleUrls: ['./confirm-close-event-modal.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatIconModule, MatProgressSpinnerModule, FormsModule, AppInputComponent, AppSelectComponent]
})
export class ConfirmCloseEventModalComponent implements OnInit {
  @Output() closeConfirmModal = new EventEmitter<void>();
  @Output() sendConfirmModal = new EventEmitter<void>();
  @Input() eventId: string;
  @Input() procedures: string;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private router: Router
  ) { }

  patientId: string | null = null;

  visitCode: string = '';
  procedureCode: string = '';
  payers: string[] = ['Kela', 'Patient'];
  selectedPayer: string = '';
  services: string[] = ['Service 1', 'Service 2', 'Service 3']
  chooseService: string = '';
  serviceDuration: string = '';
  price: string = '';
  payer: string = '';
  priceError = false;
  priceErrorMessage = '';

  visitCodeError = false;
  procedureCodeError = false;
  selectedPayerError = false;
  chooseServiceError = false;
  serviceDurationError = false;
  payerError = false;

  sending = false; // Track sending state

  ngOnInit(): void {
    this.visitCode = this.eventId;
    this.procedureCode = this.procedures;
    this.patientId = this.route.snapshot.paramMap.get('patientId');

  }

  onClose() {
    this.closeConfirmModal.emit();
    this.showWarningMessage();

  }

  onServiceSelected(selectedValue: any) {
    const temp = [
      { service: "Service 1", serviceDuration: "Duration 1", price: "Price 1" },
      { service: "Service 2", serviceDuration: "Duration 2", price: "Price 2" },
      { service: "Service 3", serviceDuration: "Duration 3", price: "Price 3" }
    ]

    this.serviceDuration = temp.filter(item => item.service === selectedValue)[0].serviceDuration;
    this.price = temp.filter(item => item.service === selectedValue)[0].price;
  }

  onPriceChange(value: string) {
    this.price = value.replace(/[^\d.]/g, '');
    this.priceError = false;
    this.priceErrorMessage = '';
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

  onConfirm() {
    this.visitCodeError = !this.visitCode;
    this.procedureCodeError = !this.procedureCode;
    this.selectedPayerError = !this.selectedPayer;
    this.chooseServiceError = !this.chooseService;
    this.serviceDurationError = !this.serviceDuration;
    // Validate price: must not be empty and must be a valid number
    if (!this.price) {
      this.priceError = true;
      this.priceErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (isNaN(Number(this.price))) {
      this.priceError = true;
      this.priceErrorMessage = 'INVALID_INPUT';
    } else {
      this.priceError = false;
      this.priceErrorMessage = '';
    }
    this.payerError = !this.payer;

    if (
      this.visitCodeError ||
      this.procedureCodeError ||
      this.selectedPayerError ||
      this.chooseServiceError ||
      this.serviceDurationError ||
      this.priceError ||
      this.payerError
    ) {
      return;
    }

    this.sending = true;

    var tempData = {
      patientId: "69d6bf03-30b1-4029-af8c-472ea7b0ddb1",
      appointmentId: this.eventId,
      practitionerId: "ed09aecd-d1e1-49c3-9f6e-ec56b5c798af",
      invoiceNumber: "string",
      eventType: "string",
      eventDate: "1995-10-01T08:01:56.673Z",
      doctorNotes: "string",
      diagnosisCode: "string",
      diagnosisDescription: "string",
      visitCode: this.visitCode,
      procedureCode: this.procedureCode,
      serviceDescription: this.serviceDuration,
      price: this.price,
      payer: this.payer,
      status: "string",
      generatedAt: "1975-04-05T15:09:41.796Z",
      sentAt: "1965-03-30T20:10:58.155Z",
      paidAt: "2021-10-18T00:01:44.026Z",
      isActive: true,
      createdBy: "5ef7c817-14c0-9db8-087d-151c285e34aa",
      updatedBy: "1a8669ac-4d77-bc65-7c37-f691d219a228",
      patientName: "string",
      patientPersonalId: "string",
      practitionerName: "string",
      appointmentDate: "1978-07-17T19:42:04.962Z"
    }
    this.patientService.savePatientInvoice(tempData).subscribe({
      next: (data) => {
        this.sending = false;
        this.showSuccessMessage();

        setTimeout(() => {
          this.router.navigate(['/home']);
        }, 1000);
      },
      error: (error) => {
        this.sending = false;
        console.error('Error saving patient invoice data:', error);
        this.showErrorMessage(error);
      }
    });
  }
} 