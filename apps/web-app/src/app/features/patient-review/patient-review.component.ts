import { Component, OnInit, Output, EventEmitter, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { DiagnosisInfoComponent } from './components/diagnosis-info/diagnosis-info.component';
import { DepartmentHBarComponent } from './components/department-h-bar/department-h-bar.component';
import { FormsModule } from '@angular/forms';
import { AppSelectComponent } from './components/app-select/app-select.component';
import { ExpandToggleButtonComponent } from './components/expand-toggle-button/expand-toggle-button.component';
import { AccordianTableComponent } from './components/accordian-table/accordian-table.component';
import { EventCardListComponent } from './components/event-card-list/event-card-list.component';
import { CreateVisitNoteComponent } from './components/create-visit-note/create-visit-note.component';
import { CreateReferralComponent } from './components/create-referral/create-referral.component';
import { MedicationListComponent } from './components/medication-list/medication-list.component';
import { CreatePrescriptionComponent } from './components/create-prescription/create-prescription.component';
import { LaboratoryReferralComponent } from './components/laboratory-referral/laboratory-referral.component';
import { ImagingReferralComponent } from './components/imaging-referral/imaging-referral.component';
import { RegulationComponent } from './components/regulation/regulation.component';
import { MedicalCertificateAComponent } from './components/medical-certificate-a/medical-certificate-a.component';
import { MedicalCertificateBComponent } from './components/medical-certificate-b/medical-certificate-b.component';
import { MedicalCertificateCComponent } from './components/medical-certificate-c/medical-certificate-c.component';
import { MedicalCertificateDComponent } from './components/medical-certificate-d/medical-certificate-d.component';
import { PatientService, PatientDto, PatientAppointment, PatientEventViewModel, PagedEventsResponse, TypedPatientEvent, VisitNoteEvent, LabReferralEvent, ImagingEvent } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedUiModule } from '../../shared/angular-material.module';
import { _, TranslateModule } from '@ngx-translate/core';
import { TravelReimbursementFormComponent } from './components/travel-reimbursement-form/travel-reimbursement-form.component';
import { DrivesLicenseCertificateComponent } from './components/drives-license-certificate/drives-license-certificate.component';
import { ExaminationTreatmentKelaComponent } from './components/examination-treatment-kela/examination-treatment-kela.component';
import { StatementTreatmentKelaComponent } from './components/statement-treatment-kela/statement-treatment-kela.component';
import { TestInteractionsComponent } from './components/test-interactions/test-interactions.component';
import { CloseEventModalComponent } from './components/modal/close-event/close-event-modal.component';
import { ConfirmCloseEventModalComponent } from './components/modal/confirm-close-event/confirm-close-event-modal.component';
import { TestOrderModalComponent } from './components/modal/test-order/test-order-modal.component';
import { AddMedicationListModalComponent } from './components/modal/add-medication-list/add-medication-list-modal.component';
import { LaboratoryReferralViewModel } from '@shared/models/laboratory-referral.model';
import { ImagingViewModel } from '@shared/models/imaging.model';
import { VisitNoteService } from '../../services/api/visit-note.service';
import { LaboratoryReferralService } from '../../services/api/laboratory-referral.service';
import { ImagingService } from '../../services/api/imaging.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Add this above the component definition
interface PatientEventVisitNotes {
  reasonForVisit?: string;
  medicalHistory?: string;
  currentStatus?: string;
  plan?: string;
  diagnosis?: string;
  procedures?: string;
}

@Component({
  selector: 'app-patient-review',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatChipsModule,
    MatMenuModule,
    MatDividerModule,
    MatTableModule,
    DiagnosisInfoComponent,
    DepartmentHBarComponent,
    AppSelectComponent,
    ExpandToggleButtonComponent,
    AccordianTableComponent,
    EventCardListComponent,
    MatProgressSpinnerModule,
    CreateVisitNoteComponent,
    CreateReferralComponent,
    MedicationListComponent,
    CreatePrescriptionComponent,
    LaboratoryReferralComponent,
    ImagingReferralComponent,
    RegulationComponent,
    MedicalCertificateAComponent,
    MedicalCertificateBComponent,
    MedicalCertificateCComponent,
    MedicalCertificateDComponent,
    TravelReimbursementFormComponent,
    DrivesLicenseCertificateComponent,
    ExaminationTreatmentKelaComponent,
    StatementTreatmentKelaComponent,
    TestInteractionsComponent,
    CloseEventModalComponent,
    ConfirmCloseEventModalComponent,
    TestOrderModalComponent,
    AddMedicationListModalComponent,
    // AppInputComponent
  ],
  templateUrl: './patient-review.component.html',
  styleUrls: ['./patient-review.component.css']
})
export class PatientReviewComponent implements OnInit {
  @Output() selectedChange = new EventEmitter<string[]>();
  windowWidth: number = window.innerWidth;

  isLoading: boolean = false;
  error: string | null = null;
  
  // Patient Review
  patientId: string | null = null;
  eventId: string | null = null;
  patient: PatientDto | null = null;
  appointmentEventId: string | null = null;
  
  appointments: PatientAppointment[] = [];
  patientEvents: PatientEventViewModel[] = [];
  eventsResponse: PagedEventsResponse | null = null;
  
  // Typed events for better type safety
  typedEvents: TypedPatientEvent[] = [];
  visitNoteEvents: VisitNoteEvent[] = [];
  labReferralEvents: LabReferralEvent[] = [];
  imagingEvents: ImagingEvent[] = [];
  openPatientDiag : boolean = false;
  showMobileMedicalSidebar = false;



  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router,
    private visitNoteService: VisitNoteService,
    private laboratoryReferralService: LaboratoryReferralService,
    private imagingService: ImagingService
  ) { }

  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId');
    if (this.patientId) {
      this.loadPatientData();
    } else {
      this.error = 'Patient ID is required';
    }

    // Load appointment details if eventId is present
    if (this.eventId) {
      this.loadAppointmentDetails();
    }

    // if (this.eventId) {
    //   this.loadQuickActionsData();
    // }
    
    // Check if there's a shortcut destination in localStorage
    const stDest = localStorage.getItem('shortcut_destination');
    if (stDest) {
      // Add a small delay to ensure animation works
      setTimeout(() => {
        switch (stDest) {
          case 'create_visit_text':
            this.openRightSidebar(stDest);
            break;
          case 'create_certificate':
            this.openRightSidebar(stDest);
            break;
          case 'way_you_go':
            this.openRightSidebar(stDest);
            break;
          case 'create_prescription':
            this.openRightSidebar(stDest);
            break;
          case 'laboratory_referral':
            this.openRightSidebar(stDest);
            break;
          case 'imaging_referral':
            this.openRightSidebar(stDest);
            break;
          case 'medical_certificate_a':
            this.openRightSidebar(stDest);
            break;
          case 'medical_certificate_b':
            this.openRightSidebar(stDest);
            break;
          case 'medical_certificate_c':
            this.openRightSidebar(stDest);
            break;
          case 'travel_reimbursement_form':
            this.openRightSidebar(stDest);
            break;
          case 'drivers_license_certificate':
            this.openRightSidebar(stDest);
            break;
          case 'examination_treatment_certificate_kela':
            this.openRightSidebar(stDest);
            break;
          case 'statement_treatment_fees_kela':
            this.openRightSidebar(stDest);
            break;
          case 'medical_certificate_d':
            this.openRightSidebar(stDest);
            break;
          case 'test_interactions':
            this.openRightSidebar(stDest);
            break;
        }
        // Clear the destination after using it
        localStorage.removeItem('shortcut_destination');
      }, 100); // Small delay to ensure animation works
    }

    window.addEventListener('resize', this.onResize.bind(this));
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.onResize.bind(this));
  }

  onResize() {
    this.windowWidth = window.innerWidth;
  }

  private loadPatientData(): void {

    this.isLoading = true;
    this.error = null;
    
    this.patientService.getPatientBrief(this.patientId!).subscribe({
      next: (data) => {
        this.patient = data;

        this.loadAppointments();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.error = 'Failed to load patient data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  private loadAppointmentDetails(): void {
    if (!this.eventId) return;

    this.patientService.getAppointmentById(this.eventId).subscribe({
      next: (response) => {
        if (response && response.data) {
          this.appointmentEventId = response.data.eventId;
        }
      },
      error: (error) => {
        console.error('Error loading appointment details:', error);
        // Don't show error to user as this is not critical
      }
    });
  }

  private loadQuickActionsData(): void {
    this.isLoading = true;
    this.error = null;

    const observables = [
      this.patientService.getPatientPrescription("950DC5FE-F2FF-44EC-2100-08DDF4D2FC07").pipe(
        catchError(error => { console.error('Error loading patient prescription data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateA("6B4A9513-57B9-4C30-A2B5-9972061A901F").pipe(
        catchError(error => { console.error('Error loading medical certificate a data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateB("784E939D-8BCC-4812-CB0C-08DDF4FEDCA0").pipe(
        catchError(error => { console.error('Error loading medical certificate b data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateC("FB21B327-DE6F-43B7-D6D0-08DDF52418B1").pipe(
        catchError(error => { console.error('Error loading medical certificate c data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateD("264EF13B-1955-4F27-A38A-D802A52E0DB8").pipe(
        catchError(error => { console.error('Error loading medical certificate d data:', error); return of(null); })
      ),
      this.patientService.getPatientMedication("ed09aecd-d1e1-49c3-9f6e-ec56b5c798af").pipe(
        catchError(error => { console.error('Error loading patient medication:', error); return of(null); })
      ),
      this.patientService.getPatientExaminationTreatmentKela("72425bac-5a1d-4ded-93be-c31ebe62f639").pipe(
        catchError(error => { console.error('Error loading patient examination treatment kela:', error); return of(null); })
      ),
      this.patientService.getPatientExaminationTreatmentKela("72425bac-5a1d-4ded-93be-c31ebe62f639").pipe(
        catchError(error => { console.error('Error loading patient examination treatment kela:', error); return of(null); })
      ),
      this.patientService.getPatientReferral("6c387123-0612-4413-8efc-0e6f9f39b77d").pipe(
        catchError(error => { console.error('Error loading patient referral:', error); return of(null); })
      ),
      this.visitNoteService.getVisitNotesByAppointment("c5abd71b-4d4e-4b4e-82f0-edc401f0ebdc").pipe(
        catchError(error => { console.error('Error loading visit notes:', error); return of(null); })
      ),
      this.imagingService.getImagingByAppointment(this.eventId!).pipe(
        catchError(error => { console.error('Error loading existing imaging:', error); return of(null); })
      ),
      this.laboratoryReferralService.getLaboratoryReferralsByAppointment(this.eventId!).pipe(
        catchError(error => { console.error('Error loading existing laboratory referrals:', error); return of(null); })
      ),
    ];

    forkJoin(observables).subscribe({
      next: ([prescription, certA, certB, certC, certD, medication, examKela, stmtKela, referral, visitNotes, imaging, labReferrals]) => {
        // Helper type guard
        const hasData = (obj: any): obj is { data: any } => obj && typeof obj === 'object' && 'data' in obj;

        // Prescription
        if (hasData(prescription)) {
          this.createPrescriptionData.name = prescription.data.patientName;
          this.createPrescriptionData.personalId = prescription.data.patientPersonalId;
          this.createPrescriptionData.identificationMethod = prescription.data.identificationMethod;
          this.createPrescriptionData.additionalExplanation = prescription.data.additionalExplanation;
          this.createPrescriptionData.reasonForTreatment = prescription.data.reasonForTreatment;
          this.createPrescriptionData.reasonForTreatmentDesc = prescription.data.otherReasonText;
          this.createPrescriptionData.activeIngredient = prescription.data.activeIngredient;
          this.createPrescriptionData.purposeOfMedication = prescription.data.purposeOfMedication;
          this.createPrescriptionData.entryMethod = prescription.data.entryMethod;
          this.createPrescriptionData.dosageInstructions = prescription.data.dosageInstructions;
          this.createPrescriptionData.packageSize = prescription.data.packageSize;
          this.createPrescriptionData.numberOfPackages = prescription.data.numberOfPackages;
          this.createPrescriptionData.permanentMedication = prescription.data.isPermanentMedication;
          this.createPrescriptionData.iteration = prescription.data.iteration;
          this.createPrescriptionData.expirationDate = prescription.data.expirationDate;
          this.createPrescriptionData.medicationSubstitutionProhibition = prescription.data.medicationSubstitutionProhibition;
          this.createPrescriptionData.renewProhibited = prescription.data.renewProhibited;
          this.createPrescriptionData.doseDispending = prescription.data.doseDispensing;
          this.createPrescriptionData.forPurchaseAbroad = prescription.data.forPurchaseAbroad;
          this.createPrescriptionData.medicationUnderCommunicableDiseasesLaw = prescription.data.medicationUnderCommunicableDiseasesLaw;
          this.createPrescriptionData.messageToPharmacy = prescription.data.messageToPharmacy;
        } else {
          this.createPrescriptionData = { ...this.createPrescriptionData };
        }
        // Medical Certificate A
        if (hasData(certA)) {
          this.medicalAData.placeOfBusiness = certA.data.workplaceName;
          this.medicalAData.personalId = certA.data.patientPersonalIdentificationCode;
          this.medicalAData.surnameAndGivenNames = certA.data.patientFullName;
          this.medicalAData.delayedDisplay = certA.data.delayDisplayToPatient;
          this.medicalAData.sicknessAllowance = certA.data.purposeSicknessAllowance;
          this.medicalAData.partialSicknessAllowance = certA.data.purposePartialSicknessAllowance;
          this.medicalAData.occupationalHealth = certA.data.purposeOccupationalHealthContinueWork;
          this.medicalAData.infectionDiseaseAllowance = certA.data.purposeInfectiousDiseaseAllowance;
          this.medicalAData.donationAllowance = certA.data.purposeDonationAllowance;
          this.medicalAData.otherSpecify = certA.data.purposeOther;
          this.medicalAData.currentJobRole = certA.data.currentJobRole;
          this.medicalAData.occupation = certA.data.occupation;
          this.medicalAData.primaryEmployer = certA.data.primaryEmployer;
          this.medicalAData.workAccident = certA.data.caseInvolvesWorkAccident;
          this.medicalAData.trafficAccident = certA.data.caseInvolvesTrafficAccident;
          this.medicalAData.leisureAccident = certA.data.caseInvolvesLeisureAccident;
          this.medicalAData.otherAccident = certA.data.caseInvolvesOtherAccident;
          this.medicalAData.suspectedOccupationalDisease = certA.data.caseInvolvesSuspectedOccupationalDisease;
          this.medicalAData.organOrTissueDonation = certA.data.caseInvolvesOrganOrTissueDonation;
          this.medicalAData.startAbsenceFromWork = certA.data.infectiousAbsenceFromWorkStart?.split('T')[0];
          this.medicalAData.endAbsenceFromWork = certA.data.infectiousAbsenceFromWorkEnd?.split('T')[0];
          this.medicalAData.startQuarantine = certA.data.infectiousQuarantineStart?.split('T')[0];
          this.medicalAData.endQuarantine = certA.data.infectiousQuarantineEnd?.split('T')[0];
          this.medicalAData.startIsolation = certA.data.infectiousIsolationStart?.split('T')[0];
          this.medicalAData.endIsolation = certA.data.infectiousIsolationEnd?.split('T')[0];
          this.medicalAData.startUnableToWork = certA.data.unableToWorkStart;
          this.medicalAData.endUnableToWork = certA.data.unableToWorkEnd;
          this.medicalAData.dateWhenTheDoctorDiagnosed = certA.data.diagnosedIncapacityDate;
          this.medicalAData.rehabilitationNeed = certA.data.rehabilitationNeed;
          this.medicalAData.forRehabilitationNeedAssessment = certA.data.recommendRehabNeedsAssessment;
          this.medicalAData.forMedicalRehabilitation = certA.data.recommendMedicalRehabilitation;
          this.medicalAData.forVocationalRehabilitation = certA.data.recommendVocationalRehabilitation;
          this.medicalAData.additionalInformation = certA.data.additionalInformation;
          this.medicalAData.place = certA.data.signaturePlace;
          this.medicalAData.time = certA.data.signatureDate?.split('T')[0];
          this.medicalAData.nameOfSinger = certA.data.signerName;
          this.medicalAData.identificationCode = certA.data.signerIdentificationCode;
          this.medicalAData.specialty = certA.data.signerSpecialtyCode;
          this.medicalAData.telephoneNumber = certA.data.signerPhoneNumber;
        } else {
          this.medicalAData = { ...this.medicalAData };
        }
        // Medical Certificate B
        if (hasData(certB)) {
          this.medicalBData.name = certB.data.patientName;
          this.medicalBData.age = certB.data.patientAge;
          this.medicalBData.personalId = certB.data.patientPersonalIdentificationCode;
          this.medicalBData.patientNativeLanguage = certB.data.patientNativeLanguage;
          this.medicalBData.patientServiceLanguage = certB.data.patientServiceLanguage;
          this.medicalBData.delayedDisplay = certB.data.delayDisplayToPatient;
          this.medicalBData.knowThePatientHealth = certB.data.knowPatientHealthConditionPersonally;
          this.medicalBData.reviewedPatientRecords = certB.data.reviewedPatientRecords;
          this.medicalBData.dontKnowPatientPreviousHealth = certB.data.doNotKnowPatientPreviousHealthCondition;
          this.medicalBData.basedOnRemoteConsultation = certB.data.statementBasedOnRemoteConsultation;
          this.medicalBData.partialSicknessAllowance = certB.data.purposePartialSicknessAllowance;
          this.medicalBData.sicknessAllowance = certB.data.purposeSicknessAllowance;
          this.medicalBData.rehabilitationAllowance = certB.data.purposeRehabilitationAllowanceDisabilityPension;
          this.medicalBData.partialRehabilitationAllowance = certB.data.purposePartialRehabilitationAllowancePartialDisabilityPension;
          this.medicalBData.careerPension = certB.data.purposeCareerPension;
          this.medicalBData.statutoryOccupationalHealthStatement = certB.data.purposeStatutoryOccupationalHealthStatement;
          this.medicalBData.otherBoardStatement = certB.data.purposeOtherBroadStatementWorkAbility;
          this.medicalBData.medicalRehabilitation = certB.data.purposeMedicalRehabilitation;
          this.medicalBData.rehabilitationPsychotherapy = certB.data.purposeRehabilitationPsychotherapy;
          this.medicalBData.vocationalRehabilitation = certB.data.purposeVocationalRehabilitation;
          this.medicalBData.youngPersonRehabilitation = certB.data.purposeYoungPersonRehabilitationAllowance;
          this.medicalBData.reimbursementRightsForMedications = certB.data.purposeReimbursementRightsMedications;
          this.medicalBData.statementForAnotherPurposes = certB.data.purposeOther;
          this.medicalBData.attachmentsToTheStatement = certB.data.hasAttachmentsToBeSentByMail;
          this.medicalBData.doctorName = certB.data.doctorName;
          this.medicalBData.date = certB.data.signatureDate?.split('T')[0];
          this.medicalBData.place = certB.data.signaturePlace;
          this.medicalBData.identificationCode = certB.data.doctorIdentificationCode;
          this.medicalBData.doctorOfficePhone = certB.data.doctorWorkplacePhone;
          this.medicalBData.specialty = certB.data.doctorSpecialty;
          this.medicalBData.specialtyOfThePhysician = certB.data.physicianInTrainingSpecialty;
          this.medicalBData.physicianWorkPlace = certB.data.physicianWorkplace;
          this.medicalBData.treatingUnit = certB.data.treatingUnit;
        } else {
          this.medicalBData = { ...this.medicalBData };
        }
        // Medical Certificate C
        if (hasData(certC)) {
          this.medicalCData.personalId = certC.data.patientPersonalIdentificationCode;
          this.medicalCData.lastAndFirstName = certC.data.patientLastAndFirstName;
          this.medicalCData.streetAddress = certC.data.patientStreetAddress;
          this.medicalCData.postalCode = certC.data.patientPostalCode;
          this.medicalCData.postalCity = certC.data.patientPostalCity;
          this.medicalCData.nameAddressOfGuardian = certC.data.guardianOrLegalRepresentativeNameAndAddress;
          this.medicalCData.diseasesAffectingFunctional = certC.data.diseasesAffectingFunctionalCapacity;
          this.medicalCData.hasFunctionalCapacity = certC.data.hasFunctionalCapacityBeenImpairedContinuously == true ? "yes" : "no";
          this.medicalCData.hasFunctionalCapacityDesc = certC.data.functionalCapacityImpairedSince?.split('T')[0];
          this.medicalCData.doesTheCareSupervision = certC.data.careSupervisionRehabilitationCausesAboveAverageStrain == true ? "yes" : "no";
          this.medicalCData.doesTheCareSupervisionDesc  = certC.data.careSupervisionRehabilitationStrainSince?.split('T')[0];
          this.medicalCData.onsetAndProgressionOfDisease = certC.data.onsetAndProgressionOfDisease;
          this.medicalCData.previousExaminationsTreatments = certC.data.previousExaminationsTreatmentsRehabilitation;
          this.medicalCData.currentSymptoms = certC.data.currentSymptoms;
          this.medicalCData.clinical = certC.data.clinicalExaminationDate?.split('T')[0];
          this.medicalCData.weight = certC.data.weightKg;
          this.medicalCData.height = certC.data.heightCm;
          this.medicalCData.mentalStateAndMemory = certC.data.mentalStateAndMemory;
          this.medicalCData.resultOfFunctionalCapacityAssessment = certC.data.functionalCapacityAssessmentResults;
          this.medicalCData.movingAroundIndoors = certC.data.movingIndoorsOrOutdoors;
          this.medicalCData.dressing = certC.data.dressing;
          this.medicalCData.personalHygieneWashing = certC.data.personalHygieneWashingToileting;
          this.medicalCData.eatingCooking = certC.data.eatingCooking;
          this.medicalCData.intrectingWithOtherPeople = certC.data.interactionWithOtherPeople;
          this.medicalCData.managingPersonalAffairsMemoryVisionHearing = certC.data.managingPersonalAffairsMemoryVisionHearing;
          this.medicalCData.takingMedications = certC.data.takingMedicationsNursingCareOxygenTherapy;
          this.medicalCData.cleaningLaundryErrandsOutsideTheHome = certC.data.cleaningLaundryErrandsOutsideHome;
          this.medicalCData.selfAccessWheelchair = certC.data.wheelchairSelfPropelled;
          this.medicalCData.assistedWheelchair = certC.data.wheelchairAssisted;
          this.medicalCData.walkerRollator = certC.data.walkerRollator;
          this.medicalCData.cruises = certC.data.crutchesAxillaryCrutches;
          this.medicalCData.otherSpecify = certC.data.otherAssistiveDevice;
          this.medicalCData.needAssistiveDevicesDesc = certC.data.otherAssistiveDeviceSpecification;
          this.medicalCData.separateAttachment = certC.data.hasSeparateAttachment == true ? "yes" : "no";
          this.medicalCData.careAndExaminationsPerformed = certC.data.careAndExaminationsPerformedAtHome;
          this.medicalCData.medicationsInUse = certC.data.medicationsInUse;
          this.medicalCData.hasFunctionalCapacityDeclined = certC.data.hasFunctionalCapacityDeclined == true ? "yes" :  certC.data.functionalCapacityDeclinedTemporarily == true ? "temporarily" :  certC.data.functionalCapacityDeclinedPermanently == true ?  'permanently' : "no";
          this.medicalCData.hasFunctionalCapacityDeclinedDesc1 = certC.data.functionalCapacityDeclinedTemporaryStartDate?.split('T')[0];
          this.medicalCData.hasFunctionalCapacityDeclinedDesc2 = certC.data.functionalCapacityDeclinedTemporaryEndDate?.split('T')[0];
          this.medicalCData.hasFunctionalCapacityDeclinedDesc3 = certC.data.functionalCapacityDeclinedTemporaryReason;
          this.medicalCData.greaterStrainAndDependencyFor16 = certC.data.causesGreaterThanUsualBurdenForMinor == true ? "yes" :  certC.data.burdenForMinorTemporarily == true ? 'temporarily' :  certC.data.burdenForMinorPermanently == true ? 'permanently' : "no";
          this.medicalCData.greaterStrainAndDependencyFor16Desc1 = certC.data.burdenForMinorTemporaryStartDate?.split('T')[0];
          this.medicalCData.greaterStrainAndDependencyFor16Desc2 = certC.data.burdenForMinorTemporaryEndDate?.split('T')[0];
          this.medicalCData.greaterStrainAndDependencyFor16Desc3 = certC.data.burdenForMinorTemporaryReason;
          this.medicalCData.doesTheCareAndRehabilitation = certC.data.careRehabilitationUnder16CausesAboveAverageStrain == true ? "yes" : "no";
          this.medicalCData.doesTheCareAndRehabilitationDesc = certC.data.careRehabilitationUnder16Details;
          this.medicalCData.howOften = certC.data.strainFrequency;
          this.medicalCData.prognosisOfTheDisease = certC.data.prognosisOfDisease;
          this.medicalCData.additionalInformation = certC.data.additionalInformation;
          this.medicalCData.doctor = certC.data.doctorName;
          this.medicalCData.signDate  = certC.data.doctorSignatureDate?.split('T')[0];
          this.medicalCData.publicHealthNurse = certC.data.publicHealthNurseName;
          this.medicalCData.dayNurse = certC.data.publicHealthNurseSignatureDate?.split('T')[0];
          this.medicalCData.healthcareUnitWhere = certC.data.healthcareUnitWhereStatementPrepared;
          this.medicalCData.applicantAgree = certC.data.applicantConsentsToDirectSending == true ? "yes" : "no";
        } else {
          this.medicalCData = { ...this.medicalCData };
        }
        // Medical Certificate D
        if (hasData(certD)) {
          this.medicalDData.patientId = certD.data.patientId;
          this.medicalDData.name = certD.data.childName;
          this.medicalDData.delayedDisplayToPatient = certD.data.delayDisplayToPatient;
          this.medicalDData.age = certD.data.childAge;
          this.medicalDData.parentPersonalId = certD.data.parent1Id;
          this.medicalDData.parentFirstName = certD.data.parent1FirstName;
          this.medicalDData.parentLastName = certD.data.parent1LastName;
          this.medicalDData.guardianPersonalId = certD.data.parent2Id;
          this.medicalDData.guardianFirstName = certD.data.parent2FirstName;
          this.medicalDData.guardianLastName = certD.data.parent2LastName;
          this.medicalDData.diagnoses = JSON.parse(certD.data.diagnosesJson);
          this.medicalDData.inHospital = certD.data.careInHospital;
          this.medicalDData.atTheHospitalOutpatientClinic = certD.data.careAtOutpatientClinic;
          this.medicalDData.inHomeCareRelatedToHospital = certD.data.careInHomeCare;
          this.medicalDData.inHomeCareIncludingTemporaryTrialPeriod = certD.data.careTrialPeriodAtSchool;
          this.medicalDData.parentParticipationInChildRehabilitation = certD.data.careRehabilitation;
          this.medicalDData.leukemia = certD.data.severeLeukemia;
          this.medicalDData.malignantTumor = certD.data.severeMalignantTumor;
          this.medicalDData.severeHeartFailure = certD.data.severeHeartDefect;
          this.medicalDData.severeAccident = certD.data.severeAccident;
          this.medicalDData.severeBurnInjury = certD.data.severeBurnInjury;
          this.medicalDData.severeMentalHealthDisorder = certD.data.severeMentalHealthDisorder;
          this.medicalDData.severeDevelopmentalDisability = certD.data.severeDevelopmentalDisability;
          this.medicalDData.severeNeurologicalDisease = certD.data.severeNeurologicalDisease;
          this.medicalDData.severePulmonaryDisease = certD.data.severePulmonaryDisease;
          this.medicalDData.severeRheumatoidArthritis = certD.data.severeRheumatoidArthritis;
          this.medicalDData.difficultToControlDiabetes = certD.data.difficultToControlDiabetes;
          this.medicalDData.theChildHasADiseaseIllnessOrInjury = certD.data.otherSevereIllness;
          this.medicalDData.theChildIllnessIsRapidlyProgressing = certD.data.rapidlyProgressingTreatmentPhase;
          this.medicalDData.treatmentOfTheChildIllnessHasStartedAnd = certD.data.specialCareReason;
          this.medicalDData.theImplementationOfTheChildCareOrUnexpectedWorsening = certD.data.seriousMedicalReason;
          this.medicalDData.anyOtherRelevantRemarks = certD.data.otherRemarks;
          this.medicalDData.contactPersonFirstName = certD.data.contactPersonFirstName;
          this.medicalDData.contactPersonLastName = certD.data.contactPersonLastName;
          this.medicalDData.contactPersonEmailAddress = certD.data.contactPersonEmail;
          this.medicalDData.contactPersonPhoneNumber = certD.data.contactPersonPhone;
          this.medicalDData.placeOfSignature = certD.data.signaturePlace;
          this.medicalDData.dateOfSignature = certD.data.signatureDate;
          this.medicalDData.nameOfSigner = certD.data.signerName;
          this.medicalDData.signerIdentificationCode = certD.data.signerIdentificationCode;
          this.medicalDData.workplace = certD.data.workplace;
          this.medicalDData.treatingUnit = certD.data.treatingUnit;
          this.medicalDData.workplacePhoneNumber = certD.data.workplacePhoneNumber;
          this.medicalDData.physicianSpecialty = certD.data.physicianSpecialty;
          this.medicalDData.specialtyOfPhysicianInTraining = certD.data.specialtyOfPhysicianInTraining;
        } else {
          this.medicalDData = { ...this.medicalDData };
        }
        // Medication
        if (hasData(medication)) {
          this.medicationListData.medicineTableData = medication.data;
        } else {
          this.medicationListData = { ...this.medicationListData };
        }
        // Examination Treatment Kela
        if (hasData(examKela)) {
          this.examinationTreatmentKelaData.patientName = examKela.data.patientName;
          this.examinationTreatmentKelaData.personalId = examKela.data.patientPersonalIdentificationCode;
          this.examinationTreatmentKelaData.theMatterConcerns = examKela.data.matterConcerns;
          this.examinationTreatmentKelaData.fiveData = JSON.parse(examKela.data.examinationsProceduresJson);
          this.examinationTreatmentKelaData.nameOfTheExaminingUnit1 = examKela.data.examiningUnitName;
          this.examinationTreatmentKelaData.nameOfTheExaminingUnit2 = examKela.data.externalExaminingUnitName;
          this.examinationTreatmentKelaData.totalCosts = examKela.data.totalCosts;
          this.examinationTreatmentKelaData.totalReimbursements = examKela.data.totalReimbursements;
          this.examinationTreatmentKelaData.patientCoPaymentShare = examKela.data.patientCoPaymentShare;
          this.examinationTreatmentKelaData.placeAndTimeSignature = examKela.data.physicianSignatureDetails;
          this.examinationTreatmentKelaData.physicianOrDentistWorkplace = examKela.data.physicianWorkplace;
          this.examinationTreatmentKelaData.placeAndTheTimeName = examKela.data.sampleTakerSignatureDetails;
        } else {
          this.examinationTreatmentKelaData = { ...this.examinationTreatmentKelaData };
        }
        // Statement Treatment Kela
        if (hasData(stmtKela)) {
          this.statementTreatmentKelaData.patientName = stmtKela.data.patientName;
          this.statementTreatmentKelaData.personalId = stmtKela.data.patientPersonalIdentificationCode;
          this.statementTreatmentKelaData.theMatterConcerns = stmtKela.data.matterConcerns;
          this.statementTreatmentKelaData.fiveData = JSON.parse(stmtKela.data.examinationsProceduresJson);
          this.statementTreatmentKelaData.nameOfTheExaminingUnit1 = stmtKela.data.examiningUnitName;
          this.statementTreatmentKelaData.nameOfTheExaminingUnit2 = stmtKela.data.externalExaminingUnitName;
          this.statementTreatmentKelaData.totalCosts = stmtKela.data.totalCosts;
          this.statementTreatmentKelaData.totalReimbursements = stmtKela.data.totalReimbursements;
          this.statementTreatmentKelaData.patientCoPaymentShare = stmtKela.data.patientCoPaymentShare;
          this.statementTreatmentKelaData.placeAndTimeSignature = stmtKela.data.physicianSignatureDetails;
          this.statementTreatmentKelaData.physicianOrDentistWorkplace = stmtKela.data.physicianWorkplace;
          this.statementTreatmentKelaData.placeAndTheTimeName = stmtKela.data.sampleTakerSignatureDetails;
        } else {
          this.statementTreatmentKelaData = { ...this.statementTreatmentKelaData };
        }
        // Referral
        if (hasData(referral)) {
          this.createReferralData.referingInstitution = referral.data.sendingUnitAndAddress;
          this.createReferralData.date = referral.data.referralDate?.split('T')[0];
          this.createReferralData.dateOfReferralReceipt = referral.data.referralArrivalDate?.split('T')[0];
          this.createReferralData.nameAndAddressOfReceivingHospital = referral.data.receivingHospitalAndClinic;
          this.createReferralData.specialtyToWhichReferred = referral.data.targetSpecialty;
          this.createReferralData.urgencyClassification = referral.data.urgencyClass;
          this.createReferralData.personalId = referral.data.nationalId,
          this.createReferralData.patientLastAndFirstNames = referral.data.patientFullName,
          this.createReferralData.occupation = referral.data.profession;
          this.createReferralData.patientStreetAddress = referral.data.patientAddress;
          this.createReferralData.postalCode = referral.data.postalCode;
          this.createReferralData.postalCity = referral.data.postOffice;
          this.createReferralData.homeMunicipality = referral.data.municipality;
          this.createReferralData.phoneNumberHome = referral.data.phoneHome;
          this.createReferralData.phoneNumberWork = referral.data.phoneWork;
          this.createReferralData.employmentStatus = referral.data.employmentStatus;
          this.createReferralData.diagnosisOrCardinalSymptom = referral.data.diagnosisOrMainComplaint;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data.history;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data.currentIllness;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data.investigationsAndTreatment;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data.reasonForReferral;
          this.createReferralData.referringPhysicianRequiresFinalReport = referral.data.needsFinalStatement == true ? "yes" : "no";
          this.createReferralData.patientBringsAttaches = referral.data.attachedRtgsOrReports == true ? "x-rays/reports" : "";
          this.createReferralData.patientBringsAttaches = referral.data.attachedLabResults == true ? "labResults" : "";
          this.createReferralData.patientBringsAttaches = referral.data.attachedOther == "other" ? "other" : "";
          this.createReferralData.patientBringsAttachesOtherDesc = referral.data.attachedOther == "other" ? referral.data.attachedOther : "";
          this.createReferralData.referringPhysicianSignature = referral.data.referringDoctorNameAndSVNumber;
          this.createReferralData.referringPhysicianAddress = referral.data.referringDoctorAddressAndPhone;
          this.createReferralData.specializedLevelHospitalCare = referral.data.specializedCare == true ? "yes" : "no";
          this.createReferralData.careLevelGroup = referral.data.careLevelGroup;
          this.createReferralData.chiefPhysicianApproval = referral.data.chiefPhysicianConfirmation;
          this.createReferralData.hospital = referral.data.receivingHospitalList;
          this.createReferralData.phoneNumber = referral.data.receivingPhone;
        } else {
          this.createReferralData = { ...this.createReferralData };
        }
        // Visit Notes
        if (visitNotes && Array.isArray(visitNotes) && visitNotes.length > 0) {
          const notes = visitNotes as PatientEventVisitNotes[];
          this.createVisitNoteData.reasonForVisit = notes.length > 0 && notes[0].reasonForVisit;
          this.createVisitNoteData.medicalHistory = notes.length > 0 && notes[0].medicalHistory;
          this.createVisitNoteData.currentStatus = notes.length > 0 && notes[0].currentStatus;
          this.createVisitNoteData.plan = notes.length > 0 && notes[0].plan;
          this.createVisitNoteData.selectedICDCodesText = notes.length > 0 && notes[0].diagnosis;
          this.createVisitNoteData.selectedProcedureCodesText = notes.length > 0 && notes[0].procedures;
        } else {
          this.createVisitNoteData = { ...this.createVisitNoteData };
        }
        // Imaging
        if (imaging && Array.isArray(imaging) && imaging.length > 0) {
          const imgs = imaging as ImagingViewModel[];
          if (imgs.length > 0) {
            const existingImaging = imgs[0];
            this.imagingReferralData.imagingReferral = existingImaging.unit;
            this.imagingReferralData.urgencyExamination = existingImaging.urgency;
            this.imagingReferralData.radiologicalExamination = existingImaging.examination.split(', ');
            this.imagingReferralData.isThePatientPregnant = existingImaging.isPregnant == true ? 'yes' : 'no';
            this.imagingReferralData.text = existingImaging.notes;
          }
        } else {
          this.imagingReferralData = { ...this.imagingReferralData };
        }
        // Laboratory Referrals
        if (labReferrals && Array.isArray(labReferrals) && labReferrals.length > 0) {
          const labs = labReferrals as LaboratoryReferralViewModel[];
          if (labs.length > 0) {
            const existingReferral = labs[0];
            this.laboratoryReferralData.orderedTests = existingReferral.orderedTests;
            this.laboratoryReferralData.sampleCollectionTime = new Date(existingReferral.sampleCollectionTime).toISOString();
            this.laboratoryReferralData.sampleCollectionSite = existingReferral.sampleCollectionSite;
            this.laboratoryReferralData.referralType = existingReferral.referralType;
            this.laboratoryReferralData.unit = existingReferral.unit;
            this.laboratoryReferralData.priority = existingReferral.priority;
            this.laboratoryReferralData.instructions = existingReferral.instructions;
            this.laboratoryReferralData.additionalInformation = existingReferral.additionalInformation;
          }
        } else {
          this.laboratoryReferralData = { ...this.laboratoryReferralData };
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.isLoading = false;
        this.error = error;
      }
    });
  }

  private loadAppointments(): void {
    if (!this.patientId) return;
    
    // Load legacy appointments (keeping for backward compatibility) - always load all appointments for left panel
    this.patientService.getPatientAppointments(this.patientId).subscribe({
      next: (data) => {
        this.appointments = data;
        console.log('All appointments loaded for left panel:', data);
        // Refresh department data after loading main data
        this.filterDepartmentData();
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });

    // Load unified patient events
    this.loadPatientEvents();
  }

  private loadPatientEvents(cursor?: string, pageSize: number = 20): void {
    if (!this.patientId) return;
    
    this.patientService.getPatientEvents(this.patientId, cursor, pageSize).subscribe({
      next: (response) => {
        this.eventsResponse = response;
        
        // If this is the first load, replace the events array
        // If this is pagination, append to the existing events
        if (!cursor) {
          this.patientEvents = response.events;
          
          // Map to typed events for first load
          this.typedEvents = this.patientService.getTypedEvents(response.events);
          this.visitNoteEvents = this.patientService.getVisitNotes(response.events);
          this.labReferralEvents = this.patientService.getLabReferrals(response.events);
          this.imagingEvents = this.patientService.getImagingResults(response.events);
        } else {
          this.patientEvents = [...this.patientEvents, ...response.events];
          // Append to typed events for pagination
          const newTypedEvents = this.patientService.getTypedEvents(response.events);
          this.typedEvents = [...this.typedEvents, ...newTypedEvents];
          this.visitNoteEvents = [...this.visitNoteEvents, ...this.patientService.getVisitNotes(response.events)];
          this.labReferralEvents = [...this.labReferralEvents, ...this.patientService.getLabReferrals(response.events)];
          this.imagingEvents = [...this.imagingEvents, ...this.patientService.getImagingResults(response.events)];
        }
      },
      error: (error) => {
        console.error('Error loading patient events:', error);
      }
    });
  }

  loadMoreEvents(): void {
    if (this.eventsResponse?.hasMore && this.eventsResponse?.nextCursor) {
      this.loadPatientEvents(this.eventsResponse.nextCursor);
    }
  }

  // Helper methods to get specific event types
  getVisitNotes(): VisitNoteEvent[] {
    return this.visitNoteEvents;
  }

  getLabReferrals(): LabReferralEvent[] {
    return this.labReferralEvents;
  }

  getImagingResults(): ImagingEvent[] {
    return this.imagingEvents;
  }

  // Helper method to get events by type
  getEventsByType(type: 'VisitNote' | 'LabReferral' | 'Imaging'): TypedPatientEvent[] {
    return this.patientService.getEventsByType(this.patientEvents, type);
  }

  // Helper method to get a specific visit note by ID
  getVisitNoteById(id: string): VisitNoteEvent | undefined {
    return this.visitNoteEvents.find(event => event.id === id);
  }

  // Helper method to get a specific lab referral by ID
  getLabReferralById(id: string): LabReferralEvent | undefined {
    return this.labReferralEvents.find(event => event.id === id);
  }

  // Helper method to get a specific imaging result by ID
  getImagingResultById(id: string): ImagingEvent | undefined {
    return this.imagingEvents.find(event => event.id === id);
  }


  // right sidebar create certificate
  showMore = false;

  // overlay and sidebar for first card
  openPatientInfo : boolean = false;

  openPatientInfoSidebar() {
    this.openPatientInfo = true;
  }

  closePatientInfoSidebar() {
    this.openPatientInfo = false;
  }

  openPatientDiagSidebar() {
    this.openPatientDiag = true;
  }

  closePatientDiagSidebar() {
    this.openPatientDiag = false;
  }

  // right sidebar
  
  sidebarTitle = '';
  isRightSidebarOpen: boolean = false;
  activeSidebarContent: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d'| 'test_interactions' | null = null;
  currentOpenSidebar: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions' | null = null;
  
  openRightSidebar(content: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions') {
    this.openMedication = false;
    
    this.currentOpenSidebar = content;
    this.activeSidebarContent = content;
    this.isRightSidebarOpen = true;

    // Set the title based on the content
    switch (content) {
      case 'create_visit_text':
        this.sidebarTitle = 'CREATE_VISIT_NOTE';
        break;
      case 'create_certificate':
        this.sidebarTitle = 'CREATE_STATEMENT';
        break;
      case 'way_you_go':
        this.sidebarTitle = 'CREATE_REFERRAL';
        break;
      case 'create_prescription':
        this.sidebarTitle = 'CREATE_PRESCRIPTION';
        break;
      case 'laboratory_referral':
        this.sidebarTitle = 'LABORATORY_REFERRAL';
        break;
      case 'imaging_referral':
        this.sidebarTitle = 'IMAGING_REFERRAL';
        break;
      case 'medical_certificate_a':
        this.sidebarTitle = 'MEDICAL_CERTIFICATE_A';
        break;
      case 'medical_certificate_b':
        this.sidebarTitle = 'MEDICAL_CERTIFICATE_B';
        break;
      case 'medical_certificate_c':
        this.sidebarTitle = 'MEDICAL_CERTIFICATE_C';
        break;
      // case 'travel_reimbursement_form':
      //   this.sidebarTitle = 'TRAVEL_REIMBURSEMENT_FORM_TITLE';
      //   break;  
      // case 'drivers_license_certificate':
      //   this.sidebarTitle = 'DRIVERS_LICENSE_CERTIFICATE_TITLE';
      //   break;
      case 'examination_treatment_certificate_kela':
        this.sidebarTitle = 'EXAMINATION_OR_TREATMENT_ORDER_KELA';
        break;
      case 'statement_treatment_fees_kela':
        this.sidebarTitle = 'STATEMENT_ON_TREATMENT';
        break;
      case 'medical_certificate_d':
        this.sidebarTitle = 'MEDICAL_CERTIFICATE_D';
        break;
      case 'test_interactions':
        this.sidebarTitle = 'CREATE_VISIT_NOTE';
        break;
    }
  }

  setCurrentSidebar(content: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions' | null) {
    if (content) {
      this.openRightSidebar(content);
    } else {
      this.closeRightSidebar();
    }
  }

  get rightSidebarWidth(): string {

    if(this.currentOpenSidebar === 'examination_treatment_certificate_kela' || this.currentOpenSidebar === 'statement_treatment_fees_kela') {
      return 'calc(100vw - 100px)';
    } else if(this.currentOpenSidebar === null){
      return '0';
    } else if(this.windowWidth < 1340) {
      return '300px';
    } else {
      return '612px';
    }
  }

  get dontShowMedicationListWidth(): string {
    if (this.currentOpenSidebar !== null) {
      if (this.windowWidth > 1340) {
        return `calc(100vw - 630px)`;
      } else if (this.windowWidth < 750) {
        return '100%'
     } else {
        return `calc(100vw - 310px)`;
      }
    } else {
      if(this.windowWidth > 1536) {
        return `calc(100vw - 625px)`
      } else if(this.windowWidth > 1280) {
        return `calc(100vw - 560px)`
      } else {
        return '100%'
      }
    }
  }


  get rightSidebarHeight(): string {
    return 'calc(100vh - 65px)';
  }

  closeRightSidebar() {
    if(this.currentOpenSidebar === 'create_visit_text' || 
      this.currentOpenSidebar === 'create_certificate' || 
      this.currentOpenSidebar === 'way_you_go' || 
      this.currentOpenSidebar === 'create_prescription' || 
      this.currentOpenSidebar === 'laboratory_referral' || 
      this.currentOpenSidebar === 'imaging_referral' ||
      this.currentOpenSidebar === 'test_interactions') {
        this.isRightSidebarOpen = false;
        this.activeSidebarContent = null;
        this.currentOpenSidebar = null;
        this.openPatientInfo = false;
        this.openPatientDiag = false;
      } else {
        this.activeSidebarContent = 'create_certificate';
        this.currentOpenSidebar = 'create_certificate';
        this.sidebarTitle = 'CREATE_STATEMENT';
      }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  showLeftSidebar() {
    this.isSidebarOpen = true;
  }

   // overlay
   isSidebarOpen: boolean = false;

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  goToCreateNewVisit() {
    this.router.navigate(['/patient', this.patientId, 'create-appointment']);
  }

  // test order mddal
  showTestOrderModal = false;
  selectedTestOrder: string[] = [];
  testOrderOptions: {title: string, value: string, desc: string}[] = [
    {title: 'Blood test package', value: 'blood_test_package', desc: '(hemoglobin, red blood cells, white blood cells, platelets, cholesterol levels, glucose levels, liver values, kidney values)'},
    {title: 'Urine test kit', value: 'urine_test_kit', desc: '(urine culture, protein content, gulcose, red blood cells, white blood cells, pH values, density)'},
    {title: 'Blood pressure package', value: 'blood_pressure_package', desc: '(blood pressure measurement, heart rate, electrocardiogram (EGC), cardiovascular risk assessment)'},
    {title: 'Abdominal pain package', value: 'abdominal_pain_package', desc: '(liver values, kidney values, abdominal ultrasound, amylase, lipase, C-reactive protein (CRP))'},
  ]

  onOpenTestOrderModal() {
    this.showTestOrderModal = true;
  }

  closeTestOrderModal() {
    this.showTestOrderModal = false;
  }

  // show previous event
  public expandedIndexes: number[] = [];
  public searchTerm: string = '';
  public selectedDate: string | null = null;
  public isExpanded: boolean = false;
  showLabResult = false;
  showImagingResult = false;
  dateOptions = ['ALL_TIME_RANGES', 'LAST_7_DAYS', 'LAST_30_DAYS', 'LAST_6_MONTHS', 'LAST_YEAR'];
  
  get departmentTableData() {
    if (!this._departmentTableData || !Array.isArray(this._departmentTableData)) {
      return [];
    }

    let filteredData = [...this._departmentTableData];

    // Apply search term filter
    if (this.departmentSearchTerm) {
      const searchTermLower = this.departmentSearchTerm.toLowerCase();
      filteredData = filteredData.filter(item => {
        // Handle both unified events and legacy appointments
        if ('title' in item) {
          // Unified event
          return item.title.toLowerCase().includes(searchTermLower) ||
                 item.type.toLowerCase().includes(searchTermLower) ||
                 (item.payload?.doctorName || '').toLowerCase().includes(searchTermLower) ||
                 (item.payload?.note || '').toLowerCase().includes(searchTermLower);
        } else {
          // Legacy appointment
          return (item as PatientAppointment).doctorName.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).eventType.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).doctorDepartment.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).appointmentDateTime.toLowerCase().includes(searchTermLower) ||
                 ((item as PatientAppointment).note || '').toLowerCase().includes(searchTermLower);
        }
      });
    }

    // Sort by date (most recent first)
    filteredData.sort((a, b) => {
      let dateA: Date, dateB: Date;
      
      if ('createdAt' in a) {
        // Unified event
        dateA = new Date(a.createdAt || 0);
        dateB = new Date(b.createdAt || 0);
      } else {
        // Legacy appointment
        dateA = new Date((a as PatientAppointment).appointmentDateTime || 0);
        dateB = new Date((b as PatientAppointment).appointmentDateTime || 0);
      }
      
      return dateB.getTime() - dateA.getTime();
    });

    return filteredData;
  }

  get tableData() {
    // Use unified events if available, otherwise fall back to appointments
    const dataSource = this.patientEvents.length > 0 ? this.patientEvents : this.appointments;
    
    if (!dataSource || !Array.isArray(dataSource)) {
      return [];
    }

    let filteredData = [...dataSource];

    // Filter by search term
    if (this.searchTerm) {
      const searchTermLower = this.searchTerm.toLowerCase();
      filteredData = filteredData.filter(item => {
        // Handle both unified events and legacy appointments
        if ('title' in item) {
          // Unified event
          return item.title.toLowerCase().includes(searchTermLower) ||
                 item.type.toLowerCase().includes(searchTermLower) ||
                 (item.payload?.doctorName || '').toLowerCase().includes(searchTermLower) ||
                 (item.payload?.note || '').toLowerCase().includes(searchTermLower);
        } else {
          // Legacy appointment
          return (item as PatientAppointment).doctorName.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).eventType.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).doctorDepartment.toLowerCase().includes(searchTermLower) ||
                 (item as PatientAppointment).appointmentDateTime.toLowerCase().includes(searchTermLower) ||
                 ((item as PatientAppointment).note || '').toLowerCase().includes(searchTermLower);
        }
      });
    }

    // Filter by lab results
    if(this.showLabResult) {
      filteredData = filteredData.filter(item => {
        if ('type' in item) {
          // Unified event - check if it's a lab-related event
          return item.type.toLowerCase().includes('lab') || 
                 item.type.toLowerCase().includes('laboratory');
        } else {
          // Legacy appointment
          return (item as PatientAppointment).eventType === '3';
        }
      });
    }

    // Filter by imaging results
    if(this.showImagingResult) {
      filteredData = filteredData.filter(item => {
        if ('type' in item) {
          // Unified event - check if it's an imaging-related event
          return item.type.toLowerCase().includes('imaging') || 
                 item.type.toLowerCase().includes('radiology');
        } else {
          // Legacy appointment - check for imaging event types
          const eventType = (item as PatientAppointment).eventType?.toLowerCase() || '';
          return eventType === 'imaging' || 
                 eventType.includes('imaging') ||
                 eventType.includes('radiology');
        }
      });
    }

    // Filter by selected date
    if (this.selectedDate && this.selectedDate !== 'ALL_TIME_RANGES') {
      const today = new Date();

      switch (this.selectedDate) {
        case 'LAST_7_DAYS':
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          filteredData = filteredData.filter(item => {
            const itemDate = 'timestamp' in item ? new Date(item.timestamp) : new Date((item as PatientAppointment).appointmentDateTime);
            return itemDate >= sevenDaysAgo;
          });
          break;
        case 'LAST_30_DAYS':
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          filteredData = filteredData.filter(item => {
            const itemDate = 'timestamp' in item ? new Date(item.timestamp) : new Date((item as PatientAppointment).appointmentDateTime);
            return itemDate >= thirtyDaysAgo;
          });
          break;
        case 'LAST_6_MONTHS':
          const sixMonthsAgo = new Date(today.setMonth(today.getMonth() - 6));
          filteredData = filteredData.filter(item => {
            const itemDate = 'timestamp' in item ? new Date(item.timestamp) : new Date((item as PatientAppointment).appointmentDateTime);
            return itemDate >= sixMonthsAgo;
          });
          break;
        case 'LAST_YEAR':
          const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1));
          filteredData = filteredData.filter(item => {
            const itemDate = 'timestamp' in item ? new Date(item.timestamp) : new Date((item as PatientAppointment).appointmentDateTime);
            return itemDate >= oneYearAgo;
          });
          break;
      }
    }

    // Sort by date (most recent first)
    filteredData.sort((a, b) => {
      const dateA = 'timestamp' in a ? new Date(a.timestamp) : new Date((a as PatientAppointment).appointmentDateTime);
      const dateB = 'timestamp' in b ? new Date(b.timestamp) : new Date((b as PatientAppointment).appointmentDateTime);
      return dateB.getTime() - dateA.getTime();
    });

    return filteredData;
  }

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    console.log('searchTerm updated:', value);
    // Refresh department data when main search changes
    this.filterDepartmentData();
  }

  onSelectDateChange(value: any) {
    this.selectedDate = value;
    console.log('Date changed:', value);
    // Refresh department data when main date filter changes
    this.filterDepartmentData();
  }

  onExpandToggle(state: boolean) {
    this.isExpanded = state;
    if (state) {
      const dataSource = this.patientEvents.length > 0 ? this.patientEvents : this.appointments;
      this.expandedIndexes = dataSource.map((_, i) => i);
    } else {
      this.expandedIndexes = [];
    }
  }

  onExpandedIndexesChange(indexes: number[]) {
    this.expandedIndexes = indexes;
    const dataSource = this.patientEvents.length > 0 ? this.patientEvents : this.appointments;
    this.isExpanded = indexes.length === dataSource.length;
  }

  showLabResults() {
    this.showLabResult = !this.showLabResult;
  }
  showImagingResults() {
    this.showImagingResult = !this.showImagingResult;
  }

  // add medicine modal

  showAddMedicineModal = false;

  onOpenAddMedicineModal() {
    this.showAddMedicineModal = true;
  }

  closeAddMedicineModal() {
    this.showAddMedicineModal = false;
  }

  // close event modal

  showCloseEventModal = false;

  onOpenCloseEventModal() {
    this.showCloseEventModal = true;
    this.showMobileMedicalSidebar = false;
  };
  
  createVisitNoteData = {
    visitNote: false,
    nursingCall: false,
    interimAssessment: false,
    consultationRequest: false,
    finalStatement: false,
    consultationResponse: false,
    remoteConsulation: false,
    reasonForVisit: '',
    medicalHistory: '',
    currentStatus: '',
    plan: '',
    selectedICDCodesText: '',
    selectedProcedureCodesText: ''
  };

  createReferralData = {
    referingInstitution : '',
    date : new Date().toISOString().split('T')[0],
    dateOfReferralReceipt : new Date().toISOString().split('T')[0],
    nameAndAddressOfReceivingHospital : '',
    urgencyClassification : 'onCall',
    specialtyToWhichReferred : '',
    personalId : '',
    patientLastAndFirstNames : '',
    occupation : '',
    patientStreetAddress : '',
    postalCode : '',
    postalCity : '',
    homeMunicipality : '',
    phoneNumberHome : '',
    phoneNumberWork : '',
    employmentStatus : 'yesAtWork',
    diagnosisOrCardinalSymptom : '',
    medicalHisoryCurrentIllness : '',
    referringPhysicianUnit : '',
    referringPhysicianRequiresFinalReport : 'yes',
    patientBringsAttaches : 'x-rays/reports',
    patientBringsAttachesOtherDesc : '',
    referringPhysicianSignature : '',
    referringPhysicianAddress : '',
    specializedLevelHospitalCare : '',
    careLevelGroup : '',
    chiefPhysicianApproval : '',
    hospital : '',
    hospitalOptions : ['Hospital 1', 'Hospital 2', 'Hospital 3'],
    phoneNumber : '',
  };

  medicationListData = {
    medicationGroup_all: false,
    medicationGroup_antibiotics: false,
    medicationGroup_heartMedicines: false,
    medicationGroup_farmacaFennia: false,
    selfPrescribed_all: false,
    selfPrescribed_selfDetermined: false,
    selfPrescribed_confirmedByDoctor: false,
    selfPrescribed_awaitingRevision: false,
    selfPrescribed_discontinuedByPatient: false,
    duration_all: false,
    duration_brief: false,
    duration_prolonged: false,
    duration_temporary: false,
    duration_continuous: false,
    routeOfAdministration_oral: false,
    routeOfAdministration_injection: false,
    routeOfAdministration_locally: false,
    routeOfAdministration_inhaling: false,
    routeOfAdministration_familyBusiness: false,
    routeOfAdministration_skinSurgery: false,
    lastModified_all: false,
    lastModified_lastWeek: false,
    lastModified_lastMonth: false,
    lastModified_last3Months: false,
    lastModified_last6Months: false,
    lastModified_lastYear: false,
    lastModified_customInterval: false,
    lastModifiedDate: new Date().toISOString().split('T')[0],
    routeOfAdministration: '',
    diagnosis: '',
    addAdditionalInformation: '',
    selectTimeRange: new Date().toISOString().split('T')[0],
    startDate: new Date().toISOString().split('T')[0],
    medicineTableData: [],
    prescriptions: [
      { patientName: 'John Doe', drug: 'Aspirin', quantity: 30, quality: '500mg', numberOfPackages: 2, deadline: '2024-07-31', validityPeriod: '6 months', alert: 'Expiring soon', alertType: 1 }
    ]
  };

  createPrescriptionData = {
    name : this.patient?.fullName,
    personalId : this.patient?.patientId,
    identificationMethodOptions : ['Social Security Number', 'Driver\'s License', 'Passport'],
    identificationMethod : '',
    additionalExplanation : '',
    reasonForTreatment : 'disease',
    reasonForTreatmentDesc : '',
    activeIngredientOptions : ['Metoprolol Orion     25mg     tabletti', 'Metoprolol Orion     25mg     tabletti'],
    activeIngredient : '',
    purposeOfMedication : '',
    entryMethodOptions : ['Text only', 'Standard dose'],
    entryMethod : '',
    dosageInstructions : '',
    packageSize : '',
    numberOfPackages : '',
    permanentMedication : false,
    iterationOptions : ['No iteration', 'Determine the number of iterations'],
    iteration : '',
    expirationDate : new Date().toISOString().split('T')[0],
    medicationStartDate : new Date().toISOString().split('T')[0],
    medicationSubstitutionProhibition : false,
    renewProhibited : false,
    doseDispending : false,
    forPurchaseAbroad : false,
    medicationUnderCommunicableDiseasesLaw : false,
    messageToPharmacy : '',
  };

  laboratoryReferralData: LaboratoryReferralViewModel = {
    patientId: '',
    orderedTests: '',
    laboratoryTestOptions: ['requesting unit: P0007 - cardiac outpatient clinic', 'requesting unit: P0007 - cardiac outpatient clinic'],
    sampleCollectionOptions: ['Outpatient laboratory A', 'Emergency laboratory'],
    sampleCollectionSite: '',
    referralType: 'single',
    sampleCollectionTime: new Date().toISOString().split('T')[0],
    additionalInformation: '',
    selectedTestOrder: [],
  };

  imagingReferralData: ImagingViewModel = {
    patientId: '',
    urgency: 'normal',
    examination: '',
    imagingReferralOptions: [
      'Cardiology Unit',
      'Neurology Unit',
      'Orthopedics Unit',
      'Radiology Unit'
    ],
    radiologicalExaminationOptions: [
      { title: 'X-Ray', value: 'xray', desc: 'Standard X-Ray examination' },
      { title: 'CT Scan', value: 'ct', desc: 'Computed Tomography' },
      { title: 'MRI', value: 'mri', desc: 'Magnetic Resonance Imaging' },
      { title: 'Ultrasound', value: 'ultrasound', desc: 'Ultrasound examination' }
    ],
    radiologicalExamination: [],
    imagingReferral: '',
    urgencyExamination: 'normal',
    isThePatientPregnant: 'no',
    text: '',
  };

  testInteractionsData = {
    visitNote: false,
    visitNoteDesc: '',
    interimAssessment: false,
    interimAssessmentDesc: '',
    finalReport: false,
    finalReportDesc: '',
    remoteReception: false,
    remoteReceptionDesc: '',
    nursingCall: false,
    nursingCallDesc: '',
    consultationRequest: false,
    consultationRequestDesc: '',
    consultationResponse: false,
    consultationResponseDesc: '',
    reasonForVisit: '',
    medicalHistory: '',
    currentStatus: '',
    plan: '',
    diagnosis: false,
    diagnosisDesc: '',
    procedures: '',
    medicationList: [
      {name: 'Emconcor', tablet: '2.5mg', dosage: '1x1', route: 'PO', status: 'permanent'},
      {name: 'Emconcor', tablet: '2.5mg', dosage: '1x1', route: 'PO', status: 'permanent'},
    ],
  };
  
  medicalAData = {
    delayedDisplayOptions :  [ 'No delay', 'Other' ],
    delayedDisplay: '',
    sicknessAllowance: false,
    partialSicknessAllowance: false,
    occupationalHealth: false,
    infectionDiseaseAllowance: false,
    donationAllowance: false,
    otherSpecify: false,
    personalId: '',
    surnameAndGivenNames: '',
    currentJobRole: '',
    occupation: '',
    primaryEmployer: '',
    mainIllnessInjury: '',
    mainIllnessInjuryOptions: ['Arthritis', 'Asthma', 'Cancer', 'Diabetes', 'Heart disease'],
    workAccident: false,
    trafficAccident: false,
    leisureAccident: false,
    otherAccident: false,
    suspectedOccupationalDisease: false,
    organOrTissueDonation: false,
    startAbsenceFromWork: new Date().toISOString().split('T')[0],
    endAbsenceFromWork: new Date().toISOString().split('T')[0],
    startQuarantine: new Date().toISOString().split('T')[0],
    endQuarantine: new Date().toISOString().split('T')[0],
    startIsolation: new Date().toISOString().split('T')[0],
    endIsolation: new Date().toISOString().split('T')[0],
    startUnableToWork: new Date().toISOString().split('T')[0],
    endUnableToWork: new Date().toISOString().split('T')[0],
    dateWhenTheDoctorDiagnosed: new Date().toISOString().split('T')[0],
    partTimeWork_40_60: '',
    rehabilitationNeed: '',
    rehabilitationNeedOptions: ['Rehabilitation assessment', 'Legal rehabilitation', 'Vocational rehabilitation'],
    forRehabilitationNeedAssessment: false,
    forMedicalRehabilitation: false,
    forVocationalRehabilitation: false,
    additionalInformation: '',
    place: '',
    time: new Date().toISOString().split('T')[0],
    nameOfSinger: '',
    identificationCode: '',
    specialty: '',
    telephoneNumber: '',
    placeOfBusiness: '',
  }

  medicalBData = {
    delayedDisplayOptions: [ 'No delay', 'Other' ],
    delayedDisplay: '',
    name: '',
    age: '',
    personalId: '',
    patientNativeLanguage: '',
    patientNativeLanguageOptions: ['Finnish', 'Swedish', 'Estonian', 'Russian', 'Other'],
    patientServiceLanguage: '',
    patientServiceLanguageOptions: ['Finnish', 'Swedish', 'Estonian', 'Russian', 'Other'],
    knowThePatientHealth: false,
    reviewedPatientRecords: false,
    dontKnowPatientPreviousHealth: false,
    basedOnRemoteConsultation: false,
    workAbility: false,
    partialSicknessAllowance: false,
    sicknessAllowance: false,
    rehabilitationAllowance: false,
    partialRehabilitationAllowance: false,
    careerPension: false,
    statutoryOccupationalHealthStatement: false,
    otherBoardStatement: false,
    rehabilitation: false,
    medicalRehabilitation: false,
    rehabilitationPsychotherapy: false,
    vocationalRehabilitation: false,
    youngPersonRehabilitation: false,
    medications: false,
    reimbursementRightsForMedications: false,
    otherPurpose: false,
    statementForAnotherPurposes: false,
    attachmentsToTheStatement: false,
    doctorName: '',
    date: new Date().toISOString().split('T')[0],
    place: '',
    identificationCode: '',
    doctorOfficePhone: '',
    specialty: '',
    specialtyOfThePhysician: '',
    physicianWorkPlace: '',
    treatingUnit: '',
  }

  medicalCData = {
    personalId: '',
    lastAndFirstName: '',
    streetAddress: '',
    postalCode: '',
    postalCity: '',
    nameAddressOfGuardian: '',
    diseasesAffectingFunctional: '',
    hasFunctionalCapacity: 'no',
    hasFunctionalCapacityDesc: '',
    doesTheCareSupervision: 'no',
    doesTheCareSupervisionDesc: '',
    onsetAndProgressionOfDisease: '',
    previousExaminationsTreatments: '',
    currentSymptoms: '',
    clinical: '',
    examination: '',
    date: new Date().toISOString().split('T')[0],
    weight: '',
    height: '',
    mentalStateAndMemory: '',
    resultOfFunctionalCapacityAssessment: '',
    movingAroundIndoors: '',
    dressing: '',
    personalHygieneWashing: '',
    eatingCooking: '',
    intrectingWithOtherPeople: '',
    managingPersonalAffairsMemoryVisionHearing: '',
    takingMedications: '',
    cleaningLaundryErrandsOutsideTheHome: '',
    selfAccessWheelchair: false,
    assistedWheelchair: false,
    walkerRollator: false,
    cruises: false,
    otherSpecify: false,
    needAssistiveDevicesDesc: '',
    separateAttachment: 'no',
    careAndExaminationsPerformed: '',
    medicationsInUse: '',
    hasFunctionalCapacityDeclined: 'no',
    hasFunctionalCapacityDeclinedDesc1: '',
    hasFunctionalCapacityDeclinedDesc2: '',
    hasFunctionalCapacityDeclinedDesc3: '',
    greaterStrainAndDependencyFor16: 'no',
    greaterStrainAndDependencyFor16Desc1: '',
    greaterStrainAndDependencyFor16Desc2: '',
    greaterStrainAndDependencyFor16Desc3: '',
    doesTheCareAndRehabilitation: 'no',
    doesTheCareAndRehabilitationDesc: '',
    howOften: 'occasionally',
    prognosisOfTheDisease: 'improves',
    additionalInformation: '',
    signDate: new Date().toISOString().split('T')[0],
    doctor: '',
    dayNurse: new Date().toISOString().split('T')[0],
    publicHealthNurse: '',
    healthcareUnitWhere: '',
    applicantAgree: 'no',
  }

  examinationTreatmentKelaData = {
    patientName: '',
    personalId: '',
    theMatterConcerns: 'diseaseTreatment',
    fiveData: [
      { col1: '', col2: '', col3: new Date().toISOString().split('T')[0], col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
    ],
    nameOfTheExaminingUnit1: '',
    totalCosts: '',
    totalReimbursements: '',
    nameOfTheExaminingUnit2: '',
    patientCoPaymentShare: '',
    placeAndTimeSignature: '',
    physicianOrDentistWorkplace: 'privateHealthcare',
    placeAndTheTimeName: '',
  }

  statementTreatmentKelaData = {
    patientName: '',
    personalId: '',
    theMatterConcerns: 'diseaseTreatment',
    fiveData: [
      { col1: '', col2: '', col3: new Date().toISOString().split('T')[0], col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
      { col1: '', col2: '', col3: '', col4: '', col5: '' },
    ],
    nameOfTheExaminingUnit1: '',
    totalCosts: '',
    totalReimbursements: '',
    nameOfTheExaminingUnit2: '',
    patientCoPaymentShare: '',
    placeAndTimeSignature: '',
    physicianOrDentistWorkplace: 'privateHealthcare',
    placeAndTheTimeName: '',
  }

  medicalDData = {
    delayedDelayedDisplayToPatientOptions: ['No delay', 'Other'],
    delayedDisplayToPatient: '',
    name: '',
    age: '',
    patientId: '',
    parentPersonalId: '',
    parentFirstName: '',
    parentLastName: '',
    guardianPersonalId: '',
    guardianFirstName: '',
    guardianLastName: '',
    diagnoses : [
      { icdText: 'Type 2 Diabetes Mellitus', icdCode: 'E11', date: '2022-03-15' },
      { icdText: 'Essential Hypertension', icdCode: 'I10', date: '2021-11-02' },
      { icdText: 'Acute Bronchitis', icdCode: 'J20', date: '2023-01-20' }
    ],
    sortAsc: true,
    inHospital: false,
    atTheHospitalOutpatientClinic: false,
    inHomeCareRelatedToHospital: false,
    inHomeCareIncludingTemporaryTrialPeriod: false,
    parentParticipationInChildRehabilitation: false,
    leukemia: false,
    malignantTumor: false,
    severeHeartFailure: false,
    severeAccident: false,
    severeBurnInjury: false,
    severeMentalHealthDisorder: false,
    severeDevelopmentalDisability: false,
    severeNeurologicalDisease: false,
    severePulmonaryDisease: false,
    severeRheumatoidArthritis: false,
    difficultToControlDiabetes: false,
    theChildHasADiseaseIllnessOrInjury: '',
    theChildIllnessIsRapidlyProgressing: '',
    treatmentOfTheChildIllnessHasStartedAnd: false,
    theImplementationOfTheChildCare: false,
    theImplementationOfTheChildCareOrUnexpectedWorsening: false,
    anyOtherRelevantRemarks: '',
    contactPersonFirstName: '',
    contactPersonLastName: '',
    contactPersonEmailAddress: '',
    contactPersonPhoneNumber: '',
    placeOfSignature: '',
    dateOfSignature: new Date().toISOString().split('T')[0],
    nameOfSigner: '',
    signerIdentificationCode: '',
    workplace: '',
    treatingUnit: '',
    workplacePhoneNumber: '',
    physicianSpecialty: '',
    specialtyOfPhysicianInTraining: '',
  }

  onCloseCloseEventModal() {
    this.showCloseEventModal = false;
  }

  onVisitNoteDataChange(updatedData: any) {
    this.createVisitNoteData = { ...updatedData };
  }

  onCreateReferralDataChange(updatedData: any) {
    this.createReferralData = { ...updatedData };
  }

  onMedicationListDataChange(updatedData: any) {
    this.medicationListData = { ...updatedData };
  }

  onCreatePrescriptionDataChange(updatedData: any) {
    this.createPrescriptionData = { ...updatedData };
  }

  onLaboratoryReferralDataChange(updatedData: LaboratoryReferralViewModel) {
    this.laboratoryReferralData = { ...updatedData };
    // Ensure selectedTestOrder is properly initialized
    if (!this.laboratoryReferralData.selectedTestOrder) {
      this.laboratoryReferralData.selectedTestOrder = [];
    }
  }

  onImagingReferralDataChange(updatedData: ImagingViewModel) {
    this.imagingReferralData = { ...updatedData };
  }

  onTestInterationsDataChange(updatedData: any) {
    this.testInteractionsData = { ...updatedData };
  }

  onMedicalADataChange(updatedData: any) {
    this.medicalAData = { ...updatedData };
  }

  onMedicalBDataChange(updatedata: any) {
    this.medicalBData = { ...updatedata };
  }

  onMedicalCDataChange(updatedData: any) {
    this.medicalCData = { ...updatedData };
  }

  onExaminationTreatmentKelaDataChange(updatedData: any) {
    this.examinationTreatmentKelaData = { ...updatedData };
  }

  onStatementTreatmentKelaDataChange(updatedData: any) {
    this.statementTreatmentKelaData = { ...updatedData };
  }

  onMedicalDDataChange(updatedData: any) {
    this.medicalDData = { ...updatedData };
  }

  // confirm close event modal
  showConfirmCloseEventModal = false;

  onConfirmCloseEvent() {
    this.showCloseEventModal = false;
    this.showConfirmCloseEventModal = true;
  }

  onCloseConfirmCloseEventModal() {
    this.showConfirmCloseEventModal = false;
  }

  onSendConfirmCloseEventModal() {
    this.showConfirmCloseEventModal = false;
    this.showAlert = true;
    setTimeout(() => {
      this.showAlert = false;
    }, 2000);
  }

  // alert modal
  showAlert = false;
  
  // department header
  selectedDepartmentCode: string | null = null;
  
  // Department panel properties
  departmentSearchTerm: string = '';
  departmentSelectedDate: string = '';
  departmentSelectedFilters: string[] = [];
  isDepartmentExpanded: boolean = false;
  departmentExpandedIndexes: number[] = [];
  private _departmentTableData: any[] = [];
  
  // Filter keys for department panel
  filterKeys = [
    { code: 'YLE', name: 'GENERAL_MEDICINE', color: 'text-[var(--color-content_24)]' },
    { code: 'TYÖ', name: 'OCCUPATIONAL_HEALTH_CARE', color: 'text-[var(--color-content_24)]'},
    { code: 'SIS', name: 'INTERNAL_MEDICINE', color: 'text-[var(--color-content_24)]'},
    { code: 'KAR', name: 'CARDIOLOGY', color: 'text-[var(--color-content_24)]'},
    { code: 'KEU', name: 'PULMONARY_DISEASES', color: 'text-[var(--color-content_24)]'},
    { code: 'NEU', name: 'NEUROLOGY', color: 'text-[var(--color-content_25)]'},
    { code: 'RAD', name: 'RADIOLOGY', color: 'text-[var(--color-content_24)]'},
    { code: 'KIR', name: 'SURGERY', color: 'text-[var(--color-content_24)]'},
    { code: 'ONK', name: 'ONCOLOGY', color: 'text-[var(--color-content_24)]'},
    { code: 'SIL', name: 'OPHTHALMOLOGY', color: 'text-[var(--color-content_24)]'},
    { code: 'NAI', name: 'GYNECOLOGY_AND_OBSTETRICS', color: 'text-[var(--color-content_24)]'},
    { code: 'LAS', name: 'PEDIATRICS', color: 'text-[var(--color-content_24)]'}
  ];

  onDepartmentCodeSelected(code: string) {
    this.selectedDepartmentCode = code;
    // Reload appointments with the new department filter
    this.loadAppointments();
    // Load department-specific data
    this.loadDepartmentData();
  }

  // Department panel methods
  getDepartmentName(code: string): string {
    const departmentMap: { [key: string]: string } = {
      'KAR': 'Cardiology',
      'NEU': 'Neurology', 
      'RAD': 'Radiology',
      'KIR': 'Surgery',
      'ONK': 'Oncology',
      'SIL': 'Ophthalmology',
      'KEU': 'Pulmonary Diseases',
      'TYÖ': 'Occupational Health Care',
      'SIS': 'Internal Medicine',
      'YLE': 'General Medicine',
      'NAI': 'Gynecology and Obstetrics',
      'LAS': 'Pediatrics'
    };
    return departmentMap[code] || code;
  }

  onDepartmentSearchTermChange(value: string) {
    this.departmentSearchTerm = value;
    this.filterDepartmentData();
  }

  onDepartmentSelectDateChange(value: string) {
    this.departmentSelectedDate = value;
    this.filterDepartmentData();
  }

  onDepartmentExpandToggle(expanded: boolean) {
    this.isDepartmentExpanded = expanded;
    if (expanded) {
      this.departmentExpandedIndexes = this._departmentTableData.map((_, index) => index);
    } else {
      this.departmentExpandedIndexes = [];
    }
  }

  onDepartmentExpandedIndexesChange(indexes: number[]) {
    this.departmentExpandedIndexes = indexes;
  }

  toggleDepartmentFilter(filterCode: string) {
    const index = this.departmentSelectedFilters.indexOf(filterCode);
    if (index > -1) {
      this.departmentSelectedFilters.splice(index, 1);
    } else {
      this.departmentSelectedFilters.push(filterCode);
    }
    this.filterDepartmentData();
  }

  private loadDepartmentData() {
    if (!this.selectedDepartmentCode) return;
    
    // Filter the existing tableData by department instead of loading separate data
    this.filterDepartmentData();
  }

  private filterDepartmentData() {
    if (!this.selectedDepartmentCode) {
      this._departmentTableData = [];
      return;
    }

    // Get the current table data (same as left panel)
    const allData = this.tableData;
    
    // Filter by department
    let filteredData = allData.filter(item => {
      // Handle both PatientAppointment and PatientEventViewModel types
      let deptCode: string | undefined;
      
      if ('doctorDepartment' in item) {
        // PatientAppointment type - extract code from parentheses
        deptCode = item.doctorDepartment?.match(/\(([^)]+)\)/)?.[1];
        console.log('PatientAppointment item:', item.doctorDepartment, 'extracted code:', deptCode);
      } else if ('payload' in item && item.payload) {
        // PatientEventViewModel type - check if payload has department info
        const payloadDept = (item.payload as any)?.doctorDepartment;
        console.log('Full payload:', item.payload);
        console.log('Payload department:', payloadDept);
        
        if (payloadDept) {
          // Try to extract from parentheses first, if not found, use the whole string
          deptCode = payloadDept.match(/\(([^)]+)\)/)?.[1] || payloadDept;
          
          // If we still don't have a code, try to map department names to codes
          if (!deptCode || deptCode === payloadDept) {
            const deptMapping: { [key: string]: string } = {
              'Cardiology': 'KAR',
              'Neurology': 'NEU',
              'Radiology': 'RAD',
              'Surgery': 'KIR',
              'Oncology': 'ONK',
              'Ophthalmology': 'SIL',
              'Pulmonary Diseases': 'KEU',
              'Occupational Health Care': 'TYÖ',
              'Internal Medicine': 'SIS',
              'General Medicine': 'YLE',
              'Gynecology and Obstetrics': 'NAI',
              'Pediatrics': 'LAS'
            };
            deptCode = deptMapping[payloadDept] || payloadDept;
          }
        }
        console.log('PatientEventViewModel item payload:', payloadDept, 'extracted code:', deptCode);
      }
      
      const matches = deptCode === this.selectedDepartmentCode;
      console.log('Item matches department filter:', matches);
      return matches;
    });

    console.log('Filtered data after department filter:', filteredData);

    // Apply additional filters (search term, date, etc.)
    if (this.departmentSearchTerm) {
      const searchTermLower = this.departmentSearchTerm.toLowerCase();
      filteredData = filteredData.filter(item => {
        // Handle both types for search
        if ('doctorName' in item) {
          // PatientAppointment type - use correct property names
          return (item.doctorName || '').toLowerCase().includes(searchTermLower) ||
                 (item.doctorDepartment || '').toLowerCase().includes(searchTermLower) ||
                 (item.visitReason || '').toLowerCase().includes(searchTermLower) ||
                 (item.note || '').toLowerCase().includes(searchTermLower);
        } else {
          // PatientEventViewModel type
          return (item.title || '').toLowerCase().includes(searchTermLower) ||
                 (item.type || '').toLowerCase().includes(searchTermLower) ||
                 ((item.payload as any)?.doctorName || '').toLowerCase().includes(searchTermLower);
        }
      });
    }

    this._departmentTableData = filteredData;
    console.log('Final department filtered data for', this.selectedDepartmentCode, ':', filteredData);
  }

  private transformAppointmentsToTableData(appointments: any[]): any[] {
    if (!appointments || !Array.isArray(appointments)) {
      return [];
    }

    let filteredData = [...appointments];

    // Filter by search term
    if (this.departmentSearchTerm) {
      const searchTermLower = this.departmentSearchTerm.toLowerCase();
      filteredData = filteredData.filter(item => {
        return (item.doctorName || '').toLowerCase().includes(searchTermLower) ||
               (item.doctorDepartment || '').toLowerCase().includes(searchTermLower) ||
               (item.visitReason || '').toLowerCase().includes(searchTermLower) ||
               (item.note || '').toLowerCase().includes(searchTermLower);
      });
    }

    // Filter by selected filters
    if (this.departmentSelectedFilters.length > 0) {
      filteredData = filteredData.filter(item => {
        // Map event types to filter codes
        const eventTypeMap: { [key: string]: string } = {
          '1': 'YLE', // Visit note
          '2': 'YLE', // Imaging
          '3': 'YLE'  // Laboratory
        };
        const itemFilterCode = eventTypeMap[item.eventType] || 'YLE';
        return this.departmentSelectedFilters.includes(itemFilterCode);
      });
    }

    // Sort by date (most recent first)
    filteredData.sort((a, b) => {
      const dateA = new Date(a.appointmentDateTime || 0);
      const dateB = new Date(b.appointmentDateTime || 0);
      return dateB.getTime() - dateA.getTime();
    });

    return filteredData;
  }

  navigateToPatient() {
    if (this.patientId) {
      console.log('Navigating to patient:', this.patientId);
      this.router.navigate(['/patient-review', this.patientId]);
    }
  }

  // modal outside click
  isOpen = false;

  @HostListener('document:click', ['$event'])
  
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.app-multi-select-dropdown')) {
      this.isOpen = false;
    }
  }

  // sidebar
  calculateAge(birthday: string): number {
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  calculateTime(time: string): string {
    const date = new Date(time);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const hour = date.getHours();
    const min = date.getMinutes();
    return day + '/' + month + '/' + year + ' ' + hour + ':' + min;
  }

  viewPatientProfile() {
		if (this.patientId) {
			this.eventId ? this.router.navigate(['/patient-profile', this.patientId, this.eventId]) : this.router.navigate(['/patient-profile', this.patientId]);
		}
	}

  // medication list right sidebar
  openMedication: boolean = false;
  openMedicationList() {
    this.openMedication = !this.openMedication;
  }

  // --- Drag-to-scroll for right sidebar main content ---
  private isSidebarDragging = false;
  private sidebarDragStartY = 0;
  private sidebarScrollStart = 0;

  onSidebarContentMouseDown(event: MouseEvent) {
    const target = event.target as HTMLElement;
    // Only activate for left mouse button
    if (event.button !== 0) return;
    this.isSidebarDragging = true;
    this.sidebarDragStartY = event.clientY;
    // Find the sidebar content div
    const sidebarContent = this.getSidebarContentElement();
    if (sidebarContent) {
      this.sidebarScrollStart = sidebarContent.scrollTop;
      // Prevent text selection while dragging
      document.body.style.userSelect = 'none';
      sidebarContent.classList.add('dragging');
    }
  }

  onSidebarContentMouseMove(event: MouseEvent) {
    if (!this.isSidebarDragging) return;
    const sidebarContent = this.getSidebarContentElement();
    if (sidebarContent) {
      const deltaY = event.clientY - this.sidebarDragStartY;
      sidebarContent.scrollTop = this.sidebarScrollStart - deltaY;
    }
  }

  onSidebarContentMouseUp(event: MouseEvent) {
    if (this.isSidebarDragging) {
      this.isSidebarDragging = false;
      document.body.style.userSelect = '';
      const sidebarContent = this.getSidebarContentElement();
      if (sidebarContent) {
        sidebarContent.classList.remove('dragging');
      }
    }
  }

  private getSidebarContentElement(): HTMLElement | null {
    // Query for the sidebar content div using a unique class or structure
    return document.querySelector('.flex-1.overflow-y-auto.hide-scrollbar') as HTMLElement;
  }

  // --- Drag-to-scroll for left sidebar ---
  private isLeftSidebarDragging = false;
  private leftSidebarDragStartY = 0;
  private leftSidebarScrollStart = 0;

  onLeftSidebarMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    this.isLeftSidebarDragging = true;
    this.leftSidebarDragStartY = event.clientY;
    const sidebarContent = this.getLeftSidebarContentElement();
    if (sidebarContent) {
      this.leftSidebarScrollStart = sidebarContent.scrollTop;
      document.body.style.userSelect = 'none';
      sidebarContent.classList.add('dragging');
    }
  }

  onLeftSidebarMouseMove(event: MouseEvent) {
    if (!this.isLeftSidebarDragging) return;
    const sidebarContent = this.getLeftSidebarContentElement();
    if (sidebarContent) {
      const deltaY = event.clientY - this.leftSidebarDragStartY;
      sidebarContent.scrollTop = this.leftSidebarScrollStart - deltaY;
    }
  }

  onLeftSidebarMouseUp(event: MouseEvent) {
    if (this.isLeftSidebarDragging) {
      this.isLeftSidebarDragging = false;
      document.body.style.userSelect = '';
      const sidebarContent = this.getLeftSidebarContentElement();
      if (sidebarContent) {
        sidebarContent.classList.remove('dragging');
      }
    }
  }

  private getLeftSidebarContentElement(): HTMLElement | null {
    return document.querySelector('.left-sidebar-drag-scroll') as HTMLElement;
  }

  // --- Drag-to-scroll for quick actions sidebar ---
  private isQuickActionsDragging = false;
  private quickActionsDragStartY = 0;
  private quickActionsScrollStart = 0;

  onQuickActionsMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    this.isQuickActionsDragging = true;
    this.quickActionsDragStartY = event.clientY;
    const quickActions = this.getQuickActionsElement();
    if (quickActions) {
      this.quickActionsScrollStart = quickActions.scrollTop;
      document.body.style.userSelect = 'none';
      quickActions.classList.add('dragging');
    }
  }

  onQuickActionsMouseMove(event: MouseEvent) {
    if (!this.isQuickActionsDragging) return;
    const quickActions = this.getQuickActionsElement();
    if (quickActions) {
      const deltaY = event.clientY - this.quickActionsDragStartY;
      quickActions.scrollTop = this.quickActionsScrollStart - deltaY;
    }
  }

  onQuickActionsMouseUp(event: MouseEvent) {
    if (this.isQuickActionsDragging) {
      this.isQuickActionsDragging = false;
      document.body.style.userSelect = '';
      const quickActions = this.getQuickActionsElement();
      if (quickActions) {
        quickActions.classList.remove('dragging');
      }
    }
  }

  private getQuickActionsElement(): HTMLElement | null {
    return document.querySelector('.quick-actions-drag-scroll') as HTMLElement;
  }

  // --- Drag-to-scroll for dontShowMedicationList main content ---
  private isDontShowMedicationListMainDragging = false;
  private dontShowMedicationListMainDragStartY = 0;
  private dontShowMedicationListMainScrollStart = 0;

  onDontShowMedicationListMainMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    this.isDontShowMedicationListMainDragging = true;
    this.dontShowMedicationListMainDragStartY = event.clientY;
    const el = this.getDontShowMedicationListMainElement();
    if (el) {
      this.dontShowMedicationListMainScrollStart = el.scrollTop;
      document.body.style.userSelect = 'none';
      el.classList.add('dragging');
    }
  }

  onDontShowMedicationListMainMouseMove(event: MouseEvent) {
    if (!this.isDontShowMedicationListMainDragging) return;
    const el = this.getDontShowMedicationListMainElement();
    if (el) {
      const deltaY = event.clientY - this.dontShowMedicationListMainDragStartY;
      el.scrollTop = this.dontShowMedicationListMainScrollStart - deltaY;
    }
  }

  onDontShowMedicationListMainMouseUp(event: MouseEvent) {
    if (this.isDontShowMedicationListMainDragging) {
      this.isDontShowMedicationListMainDragging = false;
      document.body.style.userSelect = '';
      const el = this.getDontShowMedicationListMainElement();
      if (el) {
        el.classList.remove('dragging');
      }
    }
  }

  private getDontShowMedicationListMainElement(): HTMLElement | null {
    return document.querySelector('.dontshowmedicationlist-main-drag-scroll') as HTMLElement;
  }

  // --- Drag-to-scroll for department-h-bar ---
  private isDepartmentHBarDragging = false;
  private departmentHBarDragStartX = 0;
  private departmentHBarScrollStart = 0;

  onDepartmentHBarMouseDown(event: MouseEvent) {
    if (event.button !== 0) return;
    this.isDepartmentHBarDragging = true;
    this.departmentHBarDragStartX = event.clientX;
    const el = this.getDepartmentHBarElement();
    if (el) {
      this.departmentHBarScrollStart = el.scrollLeft;
      document.body.style.userSelect = 'none';
      el.classList.add('dragging');
    }
  }

  onDepartmentHBarMouseMove(event: MouseEvent) {
    if (!this.isDepartmentHBarDragging) return;
    const el = this.getDepartmentHBarElement();
    if (el) {
      const deltaX = event.clientX - this.departmentHBarDragStartX;
      el.scrollLeft = this.departmentHBarScrollStart - deltaX;
    }
  }

  onDepartmentHBarMouseUp(event: MouseEvent) {
    if (this.isDepartmentHBarDragging) {
      this.isDepartmentHBarDragging = false;
      document.body.style.userSelect = '';
      const el = this.getDepartmentHBarElement();
      if (el) {
        el.classList.remove('dragging');
      }
    }
  }

  private getDepartmentHBarElement(): HTMLElement | null {
    return document.querySelector('.department-h-bar-drag-scroll') as HTMLElement;
  }

  get dontShowMedicationListMainHeight(): string {
    if (this.windowWidth > 1536) {
      return 'calc(100vh - 305px)';
    } else if (this.windowWidth > 1280) {
      return 'calc(100vh - 280px)';
    } else if (this.windowWidth > 1024) {
      return 'calc(100vh - 260px)';
    } else if (this.windowWidth > 768) {
      return 'calc(100vh - 245px)';
    } else if (this.windowWidth > 640) {
      return 'calc(100vh - 235px)';
    } else {
      return 'calc(100vh - 225px)';
    }
  }

  /**
   * Returns the flex direction for the filter buttons based on sidebar and window width rules.
   */
  get filterButtonFlexDirection(): 'row' | 'col' {
    if (this.currentOpenSidebar == null) {
      if (this.windowWidth > 1175) {
        return 'row';
      } else if (this.windowWidth <= 1175 && this.windowWidth > 1045) {
        return 'col';
      } else if (this.windowWidth <= 1045 && this.windowWidth > 1000) {
        return 'row';
      } else if (this.windowWidth <= 1000 && this.windowWidth > 875) {
        return 'col';
      } else if (this.windowWidth <= 875 && this.windowWidth > 660) {
        return 'row';
      } else {
        return 'col';
      }
    } else {
      if (this.windowWidth > 1370) {
        return 'row';
      } else if (this.windowWidth <= 1370 && this.windowWidth > 1340) {
        return 'col';
      } else if ( this.windowWidth <= 1000 ) {
        return 'col';
      } else {
        return 'row';
      }
    }
  }

  

} 

