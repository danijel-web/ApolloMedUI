import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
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

  patientId: string | null = null;
  eventId: string | null = null;

  delayedDisplayError = false;
  patientNativeLanguageError = false;
  patientServiceLanguageError = false;
  placeError = false;
  screenWidth: number;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private toastr: ToastrService,
    private translationService: TranslationService
  ) { }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    this.updateWorkAbility();
    this.updateRehabilitation();
    this.updateMedicines();
    this.updateOtherPurpose();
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
    var tempData = {
      certificateNumber: "string",
      certificateType: "Medical Certificate B",
      patientId: "69d6bf03-30b1-4029-af8c-472ea7b0ddb1",
      practitionerId: "ed09aecd-d1e1-49c3-9f6e-ec56b5c798af",
      appointmentId: this.eventId,
      patientName: this.data.name,
      patientAge: this.data.age,
      patientPersonalIdentificationCode: this.data.personalId,
      patientNativeLanguage: this.data.patientNativeLanguage,
      patientServiceLanguage: this.data.patientServiceLanguage,
      delayDisplayToPatient: false,
      delayType: "string",
      delayUntil: "1993-07-30T17:36:02.803Z",
      knowPatientHealthConditionPersonally: this.data.knowThePatientHealth,
      reviewedPatientRecords: this.data.reviewedPatientRecords,
      doNotKnowPatientPreviousHealthCondition: this.data.dontKnowPatientPreviousHealth,
      statementBasedOnRemoteConsultation: this.data.basedOnRemoteConsultation,
      purposePartialSicknessAllowance: this.data.partialSicknessAllowance,
      purposeSicknessAllowance: this.data.sicknessAllowance,
      purposeRehabilitationAllowanceDisabilityPension: this.data.rehabilitationAllowance,
      purposePartialRehabilitationAllowancePartialDisabilityPension: this.data.partialRehabilitationAllowance,
      purposeCareerPension: this.data.careerPension,
      purposeStatutoryOccupationalHealthStatement: this.data.statutoryOccupationalHealthStatement,
      purposeOtherBroadStatementWorkAbility: this.data.otherBoardStatement,
      purposeMedicalRehabilitation: this.data.medicalRehabilitation,
      purposeRehabilitationPsychotherapy: this.data.rehabilitationPsychotherapy,
      purposeVocationalRehabilitation: this.data.vocationalRehabilitation,
      purposeYoungPersonRehabilitationAllowance: this.data.youngPersonRehabilitation,
      purposeReimbursementRightsMedications: this.data.reimbursementRightsForMedications,
      purposeOther: this.data.statementForAnotherPurposes,
      purposeOtherText: "string",
      hasAttachmentsToBeSentByMail: this.data.attachmentsToTheStatement,
      doctorName: this.data.doctorName,
      signatureDate: this.data.date,
      signaturePlace: this.data.place,
      doctorIdentificationCode: this.data.identificationCode,
      doctorWorkplacePhone: this.data.doctorOfficePhone,
      doctorSpecialty: this.data.specialty,
      physicianInTrainingSpecialty: this.data.specialtyOfThePhysician,
      physicianWorkplace: this.data.physicianWorkPlace,
      treatingUnit: this.data.treatingUnit,
      status: "string",
      signerPhoneNumber: "string",
      pdfStoragePath: "string",
      pdfReference: "string",
      pdfGeneratedAt: "1987-11-19T04:35:02.953Z"
    }

    this.patientService.createMedicalCertificateB(tempData).subscribe({
      next: (data) => {
        console.log("save medical certificate b data successfully", data);
        this.showSuccessMessage();
        this.closeSidebar.emit();  
      },
      error: (error) => {
        console.error('Error saving medical certificate b data:', error);
        this.showErrorMessage(error);
      }
    });
  }

} 
