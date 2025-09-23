import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslationService } from '@shared/services/translation.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
import { PatientService as ApiPatientService } from '../../../../services/api/patient.service';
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
  @Input() practitionerId: string | null = null;
  @Input() patient: any; 

  patientId: string | null = null;
  eventId: string | null = null;
  practitionerName: string | null = null;
  screenWidth: number;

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

  patientGuid: string | null = null;
  patientName: string | null = null;

  loadingPatient = false;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private appointmentService: AppointmentService,
    private apiPatientService: ApiPatientService
  ) { }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    this.loadAppointmentDetails();
    this.loadPatientGuid();
  }

  private loadPatientGuid(): void {
    if (!this.patientId) {
      console.warn('No patientId available to load patient GUID');
      return;
    }

    this.loadingPatient = true;
    this.apiPatientService.getPatientByPatientId(this.patientId).subscribe({
      next: (response) => {
        console.log('Patient data loaded:', response);
        this.patientGuid = response.data?.id || response.data?.Id;
        this.patientName = response.data?.fullName || response.data?.FullName;
        this.loadingPatient = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.loadingPatient = false;
        this.toastr.error('Failed to load patient data');
      }
    });
  }

  private loadAppointmentDetails(): void {
    if (!this.eventId) {
      console.warn('No appointmentId available to load appointment details');
      return;
    }

    this.appointmentService.getAppointmentById(this.eventId).subscribe({
      next: (response) => {
        console.log('Appointment data loaded:', response);
        this.practitionerId = response.data?.practitionerId || response.data?.PractitionerId;
        this.practitionerName = response.data?.practitionerName || response.data?.PractitionerName;
      },
      error: (error) => {
        console.error('Error loading appointment data:', error);
        this.toastr.error('Failed to load appointment data');
      }
    });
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
    var tempData = {
      formNumber: "string",
      formType: "string",
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID

      appointmentId: this.eventId,
      patientName: this.data.patientName,
      patientPersonalIdentificationCode: this.patientId,
      matterConcerns: this.data.theMatterConcerns,
      providerName: "string",
      hospitalName: "string",
      departmentName: "string",
      examinationsProceduresJson: JSON.stringify(this.data.fiveData),
      examiningUnitName: this.data.nameOfTheExaminingUnit1,
      externalExaminingUnitName: this.data.nameOfTheExaminingUnit2,
      totalCosts: this.data.totalCosts,
      totalReimbursements: this.data.totalReimbursements,
      additionalInformation: "string",
      patientCoPaymentShare: this.data.patientCoPaymentShare,
      physicianSignature: "string",
      physicianSignatureDetails: this.data.placeAndTimeSignature,
      physicianWorkplace: this.data.physicianOrDentistWorkplace,
      sampleTakerSignature: "string",
      sampleTakerSignatureDetails: this.data.placeAndTheTimeName,
      status: "string",
      createdBy: "0ccf4d51-8917-25a8-069c-bcc274b1bc8d",
      updatedBy: "f378d3b4-18c4-2fab-af3a-4414d52091e6",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1956-02-19T17:13:08.328Z"
    }
    this.patientService.savePatientExaminationTreatmentKela(tempData).subscribe({
      next: (data) => {
        console.log("save examination treatment kela data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error saving examination treatment kela data:', error);
        this.showErrorMessage(error);
      }
    });
  }
} 