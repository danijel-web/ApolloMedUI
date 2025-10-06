import { Component, EventEmitter, Output, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { dummyWorkList, dummyDraftData } from '../../../../../utils/dummy';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
import { VisitNoteService } from '../../../../../services/api/visit-note.service';


@Component({
  selector: 'app-close-event-modal',
  templateUrl: './close-event-modal.component.html',
  styleUrls: ['./close-event-modal.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatIconModule, MatProgressSpinnerModule, FormsModule]
})
export class CloseEventModalComponent {
  @Output() closeCloseEventModal = new EventEmitter<void>();
  @Output() confirmCloseEventModal = new EventEmitter<void>();
  @Input() createVisitNoteData: any;
  @Input() createReferralData: any;
  @Input() medicationListData: any;
  @Input() createPrescriptionData: any;
  @Input() laboratoryReferralData: any;
  @Input() imagingReferralData: any;
  @Input() testInteractionsData: any;
  @Input() medicalAData: any;
  @Input() medicalBData: any;
  @Input() medicalCData: any;
  @Input() medicalDData: any;
  @Input() examinationTreatmentKelaData: any;
  @Input() statementTreatmentKelaData: any;
  @Input() patient: any;
  @Input() eventId: string;

  constructor(
    private patientService: PatientService,
    private router: Router,
    private toastr: ToastrService,
    private translationService: TranslationService,
    private visitNoteService: VisitNoteService

  ) { }

  screenWidth: number;

  showConfirmModal = false;
  closingVisit = false; // Track close visit loading state
  savingDraft = false; // Track save draft loading state

  data = {
    assignmentAndPlan: '123123',
  }

  icdCodes: any[] = [];

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    console.log('createVisitNoteData', this.createVisitNoteData)
    this.loadICDCodes();
  }

  confirmCloseEvent() {
    this.closingVisit = true;
    const id = (this.eventId ?? this.eventId)!;
    this.patientService.closeVisitByAppointmentId(id).subscribe({
      next: () => {
        this.closingVisit = false;
        this.confirmCloseEventModal.emit();  // let parent continue its UX flow
      },
      error: (err) => {
        this.closingVisit = false;
        console.error('Failed to close visit', err);
      }
    });
  }

  cancelCloseEvent() {
    this.closeCloseEventModal.emit();
    this.showWarningMessage();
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

  private loadICDCodes(): void {
    this.visitNoteService.getICDCodes().subscribe({
      next: (codes) => {
        console.log('ICD codes loaded:', codes);
        this.icdCodes = codes;
      },
      error: (error) => {
        console.error('Error loading ICD codes:', error);
        this.toastr.error(`Failed to load ICD codes: ${error.message || error.statusText}`);
      }
    });
  }

  getICDCodesDescription(codeDescription: string): string {
    const code = this.icdCodes.find(proc => proc.description === codeDescription);
    return code ? `${code.code} - ${code.description}` : codeDescription;
  }

  saveAsDraft() {
    this.savingDraft = true;
    
    const newWorkListEntry = {
      time: new Date().getHours() + ':' + new Date().getMinutes(),
      fullName: this.patient.fullName,
      identifier: this.patient.patientId,
      type: 'Draft',
      appointmentId: this.eventId,
      notes: [
        { comment: this.laboratoryReferralData?.additionalInformation, createdDate: new Date().toISOString() }
      ],
      currentNoteIndex: 0,
      showNotes: false
    };

    const existingWorkListIndex = dummyWorkList.findIndex(w => w.appointmentId === this.eventId);
    if (existingWorkListIndex !== -1) {
      dummyWorkList[existingWorkListIndex] = newWorkListEntry;
    } else {
      dummyWorkList.push(newWorkListEntry);
    }

    const newDraft = {
      draftId: this.eventId,
      draft: {
        createVisitNoteData: this.createVisitNoteData,
        createReferralData: this.createReferralData,
        medicationListData: this.medicationListData,
        createPrescriptionData: this.createPrescriptionData,
        laboratoryReferralData: this.laboratoryReferralData,
        imagingReferralData: this.imagingReferralData,
        testInteractionsData: this.testInteractionsData,
        medicalAData: this.medicalAData,
        medicalBData: this.medicalBData,
        medicalCData: this.medicalCData,
        medicalDData: this.medicalDData,
        examinationTreatmentKelaData: this.examinationTreatmentKelaData,
        statementTreatmentKelaData: this.statementTreatmentKelaData,
      }
    };

    const existingDraftIndex = dummyDraftData.findIndex(d => d.draftId === this.eventId);
    if (existingDraftIndex !== -1) {
      dummyDraftData[existingDraftIndex] = newDraft;
    } else {
      dummyDraftData.push(newDraft);
    }

    // Simulate async operation with timeout
    setTimeout(() => {
      this.savingDraft = false;
      this.showSuccessMessage();
      this.closeCloseEventModal.emit();
      this.router.navigate(['/home']);
    }, 500);
  }
} 