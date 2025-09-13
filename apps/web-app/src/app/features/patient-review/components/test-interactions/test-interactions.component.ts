import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-test-interactions',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, MatIconModule, TranslateModule],
  templateUrl: './test-interactions.component.html',
  styleUrls: ['./test-interactions.component.css']
})
export class TestInteractionsComponent {
  @Input() patient: any;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() openAddMedicineModal = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) { }


  
  screenWidth: number;
  // For check icon toggling on action buttons
  takeSourceChecked = false;
  takeCertificateChecked = false;

  // Error flags for required fields
  visitNoteDescError = false;
  interimAssessmentDescError = false;
  finalReportDescError = false;
  remoteReceptionDescError = false;
  nursingCallDescError = false;
  consultationRequestDescError = false;
  consultationResponseDescError = false;
  reasonForVisitError = false;
  medicalHistoryError = false;
  currentStatusError = false;
  planError = false;
  diagnosisDescError = false;
  proceduresError = false;

  // Default values for textareas
  private defaultValues: { [key: string]: string } = {
    reasonForVisit: 'Chest pain and shortness of breath',
    medicalHistory: 'The patient is a 56-year-old man with a history of hypertension and hyperkolesterolemia. He has smoked for 20 years, quit 5 years age. No previous heart disease.',
    currentStatus: 'The patient complains of a squeezing chest pain that radiates to the left arm. The pain has occurred with exertion for the past week. Breathing is slightly shallow, but there is no obvious shortness of breath.',
    plan: 'The patient is sent for an emergency cardiogram and blood tests(troponins). Follow-up in the ward and, if necessary, an echocardiogram. ASA and nitroglycerin are prescribed.',
    action: 'Troponin-T'
  };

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

  onTextareaFocus(field: string) {
    if (this[field] === '') {
      this[field] = this.defaultValues[field] || '';
    }
  }

  toggleTakeSource() {
    this.takeSourceChecked = !this.takeSourceChecked;
  }

  toggleTakeCertificate() {
    this.takeCertificateChecked = !this.takeCertificateChecked;
  }

  // Add medicine modal event
  onAddMedicineClick() {
    this.openAddMedicineModal.emit();
  }

  onDataChange() {
    this.dataChange.emit(this.data);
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
    this.visitNoteDescError = this.data.visitNote && (!this.data.visitNoteDesc || this.data.visitNoteDesc.trim() === '');
    this.interimAssessmentDescError = this.data.interimAssessment && (!this.data.interimAssessmentDesc || this.data.interimAssessmentDesc.trim() === '');
    this.finalReportDescError = this.data.finalReport && (!this.data.finalReportDesc || this.data.finalReportDesc.trim() === '');
    this.remoteReceptionDescError = this.data.remoteReception && (!this.data.remoteReceptionDesc || this.data.remoteReceptionDesc.trim() === '');
    this.nursingCallDescError = this.data.nursingCall && (!this.data.nursingCallDesc || this.data.nursingCallDesc.trim() === '');
    this.consultationRequestDescError = this.data.consultationRequest && (!this.data.consultationRequestDesc || this.data.consultationRequestDesc.trim() === '');
    this.consultationResponseDescError = this.data.consultationResponse && (!this.data.consultationResponseDesc || this.data.consultationResponseDesc.trim() === '');
    this.reasonForVisitError = !this.data.reasonForVisit || this.data.reasonForVisit.trim() === '';
    this.medicalHistoryError = !this.data.medicalHistory || this.data.medicalHistory.trim() === '';
    this.currentStatusError = !this.data.currentStatus || this.data.currentStatus.trim() === '';
    this.planError = !this.data.plan || this.data.plan.trim() === '';
    this.diagnosisDescError = this.data.diagnosis && (!this.data.diagnosisDesc || this.data.diagnosisDesc.trim() === '');
    this.proceduresError = !this.data.procedures || this.data.procedures.trim() === '';

    if (
      this.visitNoteDescError ||
      this.interimAssessmentDescError ||
      this.finalReportDescError ||
      this.remoteReceptionDescError ||
      this.nursingCallDescError ||
      this.consultationRequestDescError ||
      this.consultationResponseDescError ||
      this.reasonForVisitError ||
      this.medicalHistoryError ||
      this.currentStatusError ||
      this.planError ||
      this.diagnosisDescError ||
      this.proceduresError
    ) {
      return;
    }
    console.log("save action go");
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }
} 