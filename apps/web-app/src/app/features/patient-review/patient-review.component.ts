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
import { PatientService, PatientDto, PatientAppointment, PatientEventViewModel, PagedEventsResponse, TypedPatientEvent, VisitNoteEvent, LabReferralEvent, ImagingEvent, Specialty } from '../../services/patient/patient.service';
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
import { PatientEventVisitNotes } from '@shared/models/visit-note.model';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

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
    
    // Load specialties for dynamic filtering
    this.loadSpecialties();

    // Load appointment details if eventId is present
    if (this.eventId) {
      this.loadAppointmentDetails();
      this.loadQuickActionsData();
    }
    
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
        console.log('Patient data loaded:', data);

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

  private loadSpecialties(): void {
    this.patientService.getSpecialties().subscribe({
      next: (specialties) => {
        this.specialties = specialties.filter(s => s.isActive);
        // Update filterKeys with dynamic specialty data
        this.filterKeys = this.specialties.map(specialty => ({
          code: specialty.specialtyCode,
          name: specialty.specialtyName,
          color: specialty.specialtyColor
        }));
        console.log('Specialties loaded:', this.specialties);
        console.log('Filter keys updated:', this.filterKeys);
      },
      error: (error) => {
        console.error('Error loading specialties:', error);
        // Fallback to empty array if API fails
        this.specialties = [];
        this.filterKeys = [];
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
    // Don't set global isLoading - this is for quick actions data only
    // The global isLoading is for initial patient data load
    console.log('Loading quick actions data for appointment:', this.eventId);
    const observables = [
      this.patientService.getPatientPrescription(this.eventId!).pipe(
        catchError(error => { console.error('Error loading patient prescription data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateA(this.eventId!).pipe(
        catchError(error => { console.error('Error loading medical certificate a data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateB(this.eventId!).pipe(
        catchError(error => { console.error('Error loading medical certificate b data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateC(this.eventId!).pipe(
        catchError(error => { console.error('Error loading medical certificate c data:', error); return of(null); })
      ),
      this.patientService.getMedicalCertificateD(this.eventId!).pipe(
        catchError(error => { console.error('Error loading medical certificate d data:', error); return of(null); })
      ),
      this.patientService.getPatientMedication(this.eventId!).pipe(
        catchError(error => { console.error('Error loading patient medication:', error); return of(null); })
      ),
      this.patientService.getPatientExaminationTreatmentKela(this.eventId!).pipe(
        catchError(error => { console.error('Error loading patient examination treatment kela:', error); return of(null); })
      ),
      this.patientService.getPatientExaminationTreatmentKela(this.eventId!).pipe(
        catchError(error => { console.error('Error loading patient examination treatment kela:', error); return of(null); })
      ),
      this.patientService.getPatientReferral(this.eventId!).pipe(
        catchError(error => { console.error('Error loading patient referral:', error); return of(null); })
      ),
      this.visitNoteService.getVisitNotesByAppointment(this.eventId!).pipe(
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
        if (hasData(prescription) && prescription.data[0]) {
          this.createPrescriptionData.name = prescription.data[0]?.patientName || "";
          this.createPrescriptionData.personalId = prescription.data[0]?.patientPersonalId;
          this.createPrescriptionData.identificationMethod = prescription.data[0].identificationMethod;
          this.createPrescriptionData.additionalExplanation = prescription.data[0].additionalExplanation;
          this.createPrescriptionData.reasonForTreatment = prescription.data[0].reasonForTreatment;
          this.createPrescriptionData.reasonForTreatmentDesc = prescription.data[0].otherReasonText;
          this.createPrescriptionData.activeIngredient = prescription.data[0].activeIngredient;
          this.createPrescriptionData.purposeOfMedication = prescription.data[0].purposeOfMedication;
          this.createPrescriptionData.entryMethod = prescription.data[0].entryMethod;
          this.createPrescriptionData.dosageInstructions = prescription.data[0].dosageInstructions;
          this.createPrescriptionData.packageSize = prescription.data[0].packageSize;
          this.createPrescriptionData.numberOfPackages = prescription.data[0].numberOfPackages;
          this.createPrescriptionData.permanentMedication = prescription.data[0].isPermanentMedication;
          this.createPrescriptionData.iteration = prescription.data[0].iteration;
          this.createPrescriptionData.expirationDate = prescription.data[0].expirationDate;
          this.createPrescriptionData.medicationSubstitutionProhibition = prescription.data[0].medicationSubstitutionProhibition;
          this.createPrescriptionData.renewProhibited = prescription.data[0].renewProhibited;
          this.createPrescriptionData.doseDispending = prescription.data[0].doseDispensing;
          this.createPrescriptionData.forPurchaseAbroad = prescription.data[0].forPurchaseAbroad;
          this.createPrescriptionData.medicationUnderCommunicableDiseasesLaw = prescription.data[0].medicationUnderCommunicableDiseasesLaw;
          this.createPrescriptionData.messageToPharmacy = prescription.data[0].messageToPharmacy;
        } else {
          this.createPrescriptionData = { ...this.createPrescriptionData };
        }
        // Medical Certificate A
        if (hasData(certA) && certA.data[0]) {
          this.medicalAData.placeOfBusiness = certA.data[0]?.workplaceName;
          this.medicalAData.personalId = certA.data[0]?.patientPersonalIdentificationCode;
          this.medicalAData.surnameAndGivenNames = certA.data[0].patientFullName;
          this.medicalAData.delayedDisplay = certA.data[0].delayDisplayToPatient;
          this.medicalAData.sicknessAllowance = certA.data[0].purposeSicknessAllowance;
          this.medicalAData.partialSicknessAllowance = certA.data[0].purposePartialSicknessAllowance;
          this.medicalAData.occupationalHealth = certA.data[0].purposeOccupationalHealthContinueWork;
          this.medicalAData.infectionDiseaseAllowance = certA.data[0].purposeInfectiousDiseaseAllowance;
          this.medicalAData.donationAllowance = certA.data[0].purposeDonationAllowance;
          this.medicalAData.otherSpecify = certA.data[0].purposeOther;
          this.medicalAData.currentJobRole = certA.data[0].currentJobRole;
          this.medicalAData.occupation = certA.data[0].occupation;
          this.medicalAData.primaryEmployer = certA.data[0].primaryEmployer;
          this.medicalAData.workAccident = certA.data[0].caseInvolvesWorkAccident;
          this.medicalAData.trafficAccident = certA.data[0].caseInvolvesTrafficAccident;
          this.medicalAData.leisureAccident = certA.data[0].caseInvolvesLeisureAccident;
          this.medicalAData.otherAccident = certA.data[0].caseInvolvesOtherAccident;
          this.medicalAData.suspectedOccupationalDisease = certA.data[0].caseInvolvesSuspectedOccupationalDisease;
          this.medicalAData.organOrTissueDonation = certA.data[0].caseInvolvesOrganOrTissueDonation;
          this.medicalAData.startAbsenceFromWork = certA.data[0].infectiousAbsenceFromWorkStart?.split('T')[0];
          this.medicalAData.endAbsenceFromWork = certA.data[0].infectiousAbsenceFromWorkEnd?.split('T')[0];
          this.medicalAData.startQuarantine = certA.data[0].infectiousQuarantineStart?.split('T')[0];
          this.medicalAData.endQuarantine = certA.data[0].infectiousQuarantineEnd?.split('T')[0];
          this.medicalAData.startIsolation = certA.data[0].infectiousIsolationStart?.split('T')[0];
          this.medicalAData.endIsolation = certA.data[0].infectiousIsolationEnd?.split('T')[0];
          this.medicalAData.startUnableToWork = certA.data[0].unableToWorkStart;
          this.medicalAData.endUnableToWork = certA.data[0].unableToWorkEnd;
          this.medicalAData.dateWhenTheDoctorDiagnosed = certA.data[0].diagnosedIncapacityDate;
          this.medicalAData.rehabilitationNeed = certA.data[0].rehabilitationNeed;
          this.medicalAData.forRehabilitationNeedAssessment = certA.data[0].recommendRehabNeedsAssessment;
          this.medicalAData.forMedicalRehabilitation = certA.data[0].recommendMedicalRehabilitation;
          this.medicalAData.forVocationalRehabilitation = certA.data[0].recommendVocationalRehabilitation;
          this.medicalAData.additionalInformation = certA.data[0].additionalInformation;
          this.medicalAData.place = certA.data[0].signaturePlace;
          this.medicalAData.time = certA.data[0].signatureDate?.split('T')[0];
          this.medicalAData.nameOfSinger = certA.data[0].signerName;
          this.medicalAData.identificationCode = certA.data[0].signerIdentificationCode;
          this.medicalAData.specialty = certA.data[0].signerSpecialtyCode;
          this.medicalAData.telephoneNumber = certA.data[0].signerPhoneNumber;
        } else {
          this.medicalAData = { ...this.medicalAData };
        }
        // Medical Certificate B
        if (hasData(certB) && certB.data[0]) {
          this.medicalBData.name = certB.data[0]?.patientName || "";
          this.medicalBData.age = certB.data[0]?.patientAge;
          this.medicalBData.personalId = certB.data[0]?.patientPersonalIdentificationCode;
          this.medicalBData.patientNativeLanguage = certB.data[0].patientNativeLanguage;
          this.medicalBData.patientServiceLanguage = certB.data[0].patientServiceLanguage;
          this.medicalBData.delayedDisplay = certB.data[0].delayDisplayToPatient;
          this.medicalBData.knowThePatientHealth = certB.data[0].knowPatientHealthConditionPersonally;
          this.medicalBData.reviewedPatientRecords = certB.data[0].reviewedPatientRecords;
          this.medicalBData.dontKnowPatientPreviousHealth = certB.data[0].doNotKnowPatientPreviousHealthCondition;
          this.medicalBData.basedOnRemoteConsultation = certB.data[0].statementBasedOnRemoteConsultation;
          this.medicalBData.partialSicknessAllowance = certB.data[0].purposePartialSicknessAllowance;
          this.medicalBData.sicknessAllowance = certB.data[0].purposeSicknessAllowance;
          this.medicalBData.rehabilitationAllowance = certB.data[0].purposeRehabilitationAllowanceDisabilityPension;
          this.medicalBData.partialRehabilitationAllowance = certB.data[0].purposePartialRehabilitationAllowancePartialDisabilityPension;
          this.medicalBData.careerPension = certB.data[0].purposeCareerPension;
          this.medicalBData.statutoryOccupationalHealthStatement = certB.data[0].purposeStatutoryOccupationalHealthStatement;
          this.medicalBData.otherBoardStatement = certB.data[0].purposeOtherBroadStatementWorkAbility;
          this.medicalBData.medicalRehabilitation = certB.data[0].purposeMedicalRehabilitation;
          this.medicalBData.rehabilitationPsychotherapy = certB.data[0].purposeRehabilitationPsychotherapy;
          this.medicalBData.vocationalRehabilitation = certB.data[0].purposeVocationalRehabilitation;
          this.medicalBData.youngPersonRehabilitation = certB.data[0].purposeYoungPersonRehabilitationAllowance;
          this.medicalBData.reimbursementRightsForMedications = certB.data[0].purposeReimbursementRightsMedications;
          this.medicalBData.statementForAnotherPurposes = certB.data[0].purposeOther;
          this.medicalBData.attachmentsToTheStatement = certB.data[0].hasAttachmentsToBeSentByMail;
          this.medicalBData.doctorName = certB.data[0].doctorName;
          this.medicalBData.date = certB.data[0].signatureDate?.split('T')[0];
          this.medicalBData.place = certB.data[0].signaturePlace;
          this.medicalBData.identificationCode = certB.data[0].doctorIdentificationCode;
          this.medicalBData.doctorOfficePhone = certB.data[0].doctorWorkplacePhone;
          this.medicalBData.specialty = certB.data[0].doctorSpecialty;
          this.medicalBData.specialtyOfThePhysician = certB.data[0].physicianInTrainingSpecialty;
          this.medicalBData.physicianWorkPlace = certB.data[0].physicianWorkplace;
          this.medicalBData.treatingUnit = certB.data[0].treatingUnit;
        } else {
          this.medicalBData = { ...this.medicalBData };
        }
        // Medical Certificate C
        if (hasData(certC) && certC.data[0]) {
          this.medicalCData.personalId = certC.data[0]?.patientPersonalIdentificationCode;
          this.medicalCData.lastAndFirstName = certC.data[0].patientLastAndFirstName || "";
          this.medicalCData.streetAddress = certC.data[0].patientStreetAddress;
          this.medicalCData.postalCode = certC.data[0].patientPostalCode;
          this.medicalCData.postalCity = certC.data[0].patientPostalCity;
          this.medicalCData.nameAddressOfGuardian = certC.data[0].guardianOrLegalRepresentativeNameAndAddress;
          this.medicalCData.diseasesAffectingFunctional = certC.data[0].diseasesAffectingFunctionalCapacity;
          this.medicalCData.hasFunctionalCapacity = certC.data[0].hasFunctionalCapacityBeenImpairedContinuously == true ? "yes" : "no";
          this.medicalCData.hasFunctionalCapacityDesc = certC.data[0].functionalCapacityImpairedSince?.split('T')[0];
          this.medicalCData.doesTheCareSupervision = certC.data[0].careSupervisionRehabilitationCausesAboveAverageStrain == true ? "yes" : "no";
          this.medicalCData.doesTheCareSupervisionDesc  = certC.data[0].careSupervisionRehabilitationStrainSince?.split('T')[0];
          this.medicalCData.onsetAndProgressionOfDisease = certC.data[0].onsetAndProgressionOfDisease;
          this.medicalCData.previousExaminationsTreatments = certC.data[0].previousExaminationsTreatmentsRehabilitation;
          this.medicalCData.currentSymptoms = certC.data[0].currentSymptoms;
          this.medicalCData.clinical = certC.data[0].clinicalExaminationDate?.split('T')[0];
          this.medicalCData.weight = certC.data[0].weightKg;
          this.medicalCData.height = certC.data[0].heightCm;
          this.medicalCData.mentalStateAndMemory = certC.data[0].mentalStateAndMemory;
          this.medicalCData.resultOfFunctionalCapacityAssessment = certC.data[0].functionalCapacityAssessmentResults;
          this.medicalCData.movingAroundIndoors = certC.data[0].movingIndoorsOrOutdoors;
          this.medicalCData.dressing = certC.data[0].dressing;
          this.medicalCData.personalHygieneWashing = certC.data[0].personalHygieneWashingToileting;
          this.medicalCData.eatingCooking = certC.data[0].eatingCooking;
          this.medicalCData.intrectingWithOtherPeople = certC.data[0].interactionWithOtherPeople;
          this.medicalCData.managingPersonalAffairsMemoryVisionHearing = certC.data[0].managingPersonalAffairsMemoryVisionHearing;
          this.medicalCData.takingMedications = certC.data[0].takingMedicationsNursingCareOxygenTherapy;
          this.medicalCData.cleaningLaundryErrandsOutsideTheHome = certC.data[0].cleaningLaundryErrandsOutsideHome;
          this.medicalCData.selfAccessWheelchair = certC.data[0].wheelchairSelfPropelled;
          this.medicalCData.assistedWheelchair = certC.data[0].wheelchairAssisted;
          this.medicalCData.walkerRollator = certC.data[0].walkerRollator;
          this.medicalCData.cruises = certC.data[0].crutchesAxillaryCrutches;
          this.medicalCData.otherSpecify = certC.data[0].otherAssistiveDevice;
          this.medicalCData.needAssistiveDevicesDesc = certC.data[0].otherAssistiveDeviceSpecification;
          this.medicalCData.separateAttachment = certC.data[0].hasSeparateAttachment == true ? "yes" : "no";
          this.medicalCData.careAndExaminationsPerformed = certC.data[0].careAndExaminationsPerformedAtHome;
          this.medicalCData.medicationsInUse = certC.data[0].medicationsInUse;
          this.medicalCData.hasFunctionalCapacityDeclined = certC.data[0].hasFunctionalCapacityDeclined == true ? "yes" :  certC.data[0].functionalCapacityDeclinedTemporarily == true ? "temporarily" :  certC.data[0].functionalCapacityDeclinedPermanently == true ?  'permanently' : "no";
          this.medicalCData.hasFunctionalCapacityDeclinedDesc1 = certC.data[0].functionalCapacityDeclinedTemporaryStartDate?.split('T')[0];
          this.medicalCData.hasFunctionalCapacityDeclinedDesc2 = certC.data[0].functionalCapacityDeclinedTemporaryEndDate?.split('T')[0];
          this.medicalCData.hasFunctionalCapacityDeclinedDesc3 = certC.data[0].functionalCapacityDeclinedTemporaryReason;
          this.medicalCData.greaterStrainAndDependencyFor16 = certC.data[0].causesGreaterThanUsualBurdenForMinor == true ? "yes" :  certC.data[0].burdenForMinorTemporarily == true ? 'temporarily' :  certC.data[0].burdenForMinorPermanently == true ? 'permanently' : "no";
          this.medicalCData.greaterStrainAndDependencyFor16Desc1 = certC.data[0].burdenForMinorTemporaryStartDate?.split('T')[0];
          this.medicalCData.greaterStrainAndDependencyFor16Desc2 = certC.data[0].burdenForMinorTemporaryEndDate?.split('T')[0];
          this.medicalCData.greaterStrainAndDependencyFor16Desc3 = certC.data[0].burdenForMinorTemporaryReason;
          this.medicalCData.doesTheCareAndRehabilitation = certC.data[0].careRehabilitationUnder16CausesAboveAverageStrain == true ? "yes" : "no";
          this.medicalCData.doesTheCareAndRehabilitationDesc = certC.data[0].careRehabilitationUnder16Details;
          this.medicalCData.howOften = certC.data[0].strainFrequency;
          this.medicalCData.prognosisOfTheDisease = certC.data[0].prognosisOfDisease;
          this.medicalCData.additionalInformation = certC.data[0].additionalInformation;
          this.medicalCData.doctor = certC.data[0].doctorName;
          this.medicalCData.signDate  = certC.data[0].doctorSignatureDate?.split('T')[0];
          this.medicalCData.publicHealthNurse = certC.data[0].publicHealthNurseName;
          this.medicalCData.dayNurse = certC.data[0].publicHealthNurseSignatureDate?.split('T')[0];
          this.medicalCData.healthcareUnitWhere = certC.data[0].healthcareUnitWhereStatementPrepared;
          this.medicalCData.applicantAgree = certC.data[0].applicantConsentsToDirectSending == true ? "yes" : "no";
        } else {
          this.medicalCData = { ...this.medicalCData };
        }
        // Medical Certificate D
        const certDData = this.extractApiData(certD);
        if (certDData && certDData[0]) {
          this.medicalDData.patientId = certDData[0].patientId;
          this.medicalDData.name = certDData[0].childName;
          this.medicalDData.delayedDisplayToPatient = certDData[0].delayDisplayToPatient;
          this.medicalDData.age = certDData[0].childAge;
          this.medicalDData.parentPersonalId = certDData[0].parent1Id;
          this.medicalDData.parentFirstName = certDData[0].parent1FirstName;
          this.medicalDData.parentLastName = certDData[0].parent1LastName;
          this.medicalDData.guardianPersonalId = certDData[0].parent2Id;
          this.medicalDData.guardianFirstName = certDData[0].parent2FirstName;
          this.medicalDData.guardianLastName = certDData[0].parent2LastName;
          this.medicalDData.diagnoses = certDData[0].diagnosesJson ? JSON.parse(certDData[0].diagnosesJson) : [];
          this.medicalDData.inHospital = certDData[0].careInHospital;
          this.medicalDData.atTheHospitalOutpatientClinic = certDData[0].careAtOutpatientClinic;
          this.medicalDData.inHomeCareRelatedToHospital = certDData[0].careInHomeCare;
          this.medicalDData.inHomeCareIncludingTemporaryTrialPeriod = certDData[0].careTrialPeriodAtSchool;
          this.medicalDData.parentParticipationInChildRehabilitation = certDData[0].careRehabilitation;
          this.medicalDData.leukemia = certDData[0].severeLeukemia;
          this.medicalDData.malignantTumor = certDData[0].severeMalignantTumor;
          this.medicalDData.severeHeartFailure = certDData[0].severeHeartDefect;
          this.medicalDData.severeAccident = certDData[0].severeAccident;
          this.medicalDData.severeBurnInjury = certDData[0].severeBurnInjury;
          this.medicalDData.severeMentalHealthDisorder = certDData[0].severeMentalHealthDisorder;
          this.medicalDData.severeDevelopmentalDisability = certDData[0].severeDevelopmentalDisability;
          this.medicalDData.severeNeurologicalDisease = certDData[0].severeNeurologicalDisease;
          this.medicalDData.severePulmonaryDisease = certDData[0].severePulmonaryDisease;
          this.medicalDData.severeRheumatoidArthritis = certDData[0].severeRheumatoidArthritis;
          this.medicalDData.difficultToControlDiabetes = certDData[0].difficultToControlDiabetes;
          this.medicalDData.theChildHasADiseaseIllnessOrInjury = certDData[0].otherSevereIllness;
          this.medicalDData.theChildIllnessIsRapidlyProgressing = certDData[0].rapidlyProgressingTreatmentPhase;
          this.medicalDData.treatmentOfTheChildIllnessHasStartedAnd = certDData[0].specialCareReason;
          this.medicalDData.theImplementationOfTheChildCareOrUnexpectedWorsening = certDData[0].seriousMedicalReason;
          this.medicalDData.anyOtherRelevantRemarks = certDData[0].otherRemarks;
          this.medicalDData.contactPersonFirstName = certDData[0].contactPersonFirstName;
          this.medicalDData.contactPersonLastName = certDData[0].contactPersonLastName;
          this.medicalDData.contactPersonEmailAddress = certDData[0].contactPersonEmail;
          this.medicalDData.contactPersonPhoneNumber = certDData[0].contactPersonPhone;
          this.medicalDData.placeOfSignature = certDData[0].signaturePlace;
          this.medicalDData.dateOfSignature = certDData[0].signatureDate;
          this.medicalDData.nameOfSigner = certDData[0].signerName;
          this.medicalDData.signerIdentificationCode = certDData[0].signerIdentificationCode;
          this.medicalDData.workplace = certDData[0].workplace;
          this.medicalDData.treatingUnit = certDData[0].treatingUnit;
          this.medicalDData.workplacePhoneNumber = certDData[0].workplacePhoneNumber;
          this.medicalDData.physicianSpecialty = certDData[0].physicianSpecialty;
          this.medicalDData.specialtyOfPhysicianInTraining = certDData[0].specialtyOfPhysicianInTraining;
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
        const examKelaData = this.extractApiData(examKela);
        if (examKelaData && examKelaData[0]) {
          console.log("examKelaData", examKelaData)
          this.examinationTreatmentKelaData.patientName = examKelaData[0]?.patientName || "";
          this.examinationTreatmentKelaData.personalId = examKelaData[0]?.patientPersonalIdentificationCode;
          this.examinationTreatmentKelaData.theMatterConcerns = examKelaData[0].matterConcerns;
          this.examinationTreatmentKelaData.fiveData = examKelaData[0].examinationsProceduresJson ? JSON.parse(examKelaData[0].examinationsProceduresJson) : [];
          this.examinationTreatmentKelaData.nameOfTheExaminingUnit1 = examKelaData[0].examiningUnitName;
          this.examinationTreatmentKelaData.nameOfTheExaminingUnit2 = examKelaData[0].externalExaminingUnitName;
          this.examinationTreatmentKelaData.totalCosts = examKelaData[0].totalCosts;
          this.examinationTreatmentKelaData.totalReimbursements = examKelaData[0].totalReimbursements;
          this.examinationTreatmentKelaData.patientCoPaymentShare = examKelaData[0].patientCoPaymentShare;
          this.examinationTreatmentKelaData.placeAndTimeSignature = examKelaData[0].physicianSignatureDetails;
          this.examinationTreatmentKelaData.physicianOrDentistWorkplace = examKelaData[0].physicianWorkplace;
          this.examinationTreatmentKelaData.placeAndTheTimeName = examKelaData[0].sampleTakerSignatureDetails;
        } else {
          this.examinationTreatmentKelaData = { ...this.examinationTreatmentKelaData };
        }
        // Statement Treatment Kela
        const stmtKelaData = this.extractApiData(stmtKela);
        if (stmtKelaData && stmtKelaData[0]) {
          this.statementTreatmentKelaData.patientName = stmtKelaData[0]?.patientName || "";
          this.statementTreatmentKelaData.personalId = stmtKelaData[0]?.patientPersonalIdentificationCode;
          this.statementTreatmentKelaData.theMatterConcerns = stmtKelaData[0].matterConcerns;
          this.statementTreatmentKelaData.fiveData = stmtKelaData[0].examinationsProceduresJson ? JSON.parse(stmtKelaData[0].examinationsProceduresJson) : [];
          this.statementTreatmentKelaData.nameOfTheExaminingUnit1 = stmtKelaData[0].examiningUnitName;
          this.statementTreatmentKelaData.nameOfTheExaminingUnit2 = stmtKelaData[0].externalExaminingUnitName;
          this.statementTreatmentKelaData.totalCosts = stmtKelaData[0].totalCosts;
          this.statementTreatmentKelaData.totalReimbursements = stmtKelaData[0].totalReimbursements;
          this.statementTreatmentKelaData.patientCoPaymentShare = stmtKelaData[0].patientCoPaymentShare;
          this.statementTreatmentKelaData.placeAndTimeSignature = stmtKelaData[0].physicianSignatureDetails;
          this.statementTreatmentKelaData.physicianOrDentistWorkplace = stmtKelaData[0].physicianWorkplace;
          this.statementTreatmentKelaData.placeAndTheTimeName = stmtKelaData[0].sampleTakerSignatureDetails;
        } else {
          this.statementTreatmentKelaData = { ...this.statementTreatmentKelaData };
        }
        // Referral
        if (hasData(referral) && referral.data[0]) {
          this.createReferralData.referingInstitution = referral.data[0].sendingUnitAndAddress;
          this.createReferralData.date = referral.data[0].referralDate?.split('T')[0];
          this.createReferralData.dateOfReferralReceipt = referral.data[0].referralArrivalDate?.split('T')[0];
          this.createReferralData.nameAndAddressOfReceivingHospital = referral.data[0].receivingHospitalAndClinic;
          this.createReferralData.specialtyToWhichReferred = referral.data[0].targetSpecialty;
          this.createReferralData.urgencyClassification = referral.data[0].urgencyClass;
          this.createReferralData.personalId = referral.data[0].nationalId,
          this.createReferralData.patientLastAndFirstNames = referral.data[0].patientFullName,
          this.createReferralData.occupation = referral.data[0].profession;
          this.createReferralData.patientStreetAddress = referral.data[0].patientAddress;
          this.createReferralData.postalCode = referral.data[0].postalCode;
          this.createReferralData.postalCity = referral.data[0].postOffice;
          this.createReferralData.homeMunicipality = referral.data[0].municipality;
          this.createReferralData.phoneNumberHome = referral.data[0].phoneHome;
          this.createReferralData.phoneNumberWork = referral.data[0].phoneWork;
          this.createReferralData.employmentStatus = referral.data[0].employmentStatus;
          this.createReferralData.diagnosisOrCardinalSymptom = referral.data[0].diagnosisOrMainComplaint;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data[0].history;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data[0].currentIllness;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data[0].investigationsAndTreatment;
          this.createReferralData.medicalHisoryCurrentIllness = referral.data[0].reasonForReferral;
          this.createReferralData.referringPhysicianRequiresFinalReport = referral.data[0].needsFinalStatement == true ? "yes" : "no";
          this.createReferralData.patientBringsAttaches = referral.data[0].attachedRtgsOrReports == true ? "x-rays/reports" : "";
          this.createReferralData.patientBringsAttaches = referral.data[0].attachedLabResults == true ? "labResults" : "";
          this.createReferralData.patientBringsAttaches = referral.data[0].attachedOther == "other" ? "other" : "";
          this.createReferralData.patientBringsAttachesOtherDesc = referral.data[0].attachedOther == "other" ? referral.data[0].attachedOther : "";
          this.createReferralData.referringPhysicianSignature = referral.data[0].referringDoctorNameAndSVNumber;
          this.createReferralData.referringPhysicianAddress = referral.data[0].referringDoctorAddressAndPhone;
          this.createReferralData.specializedLevelHospitalCare = referral.data[0].specializedCare == true ? "yes" : "no";
          this.createReferralData.careLevelGroup = referral.data[0].careLevelGroup;
          this.createReferralData.chiefPhysicianApproval = referral.data[0].chiefPhysicianConfirmation;
          this.createReferralData.hospital = referral.data[0].receivingHospitalList;
          this.createReferralData.phoneNumber = referral.data[0].receivingPhone;
        } else {
          this.createReferralData = { ...this.createReferralData };
        }
        // Visit Notes
        console.log('Visit notes raw data:', visitNotes);
        if (visitNotes && Array.isArray(visitNotes) && visitNotes.length > 0) {
          const notes = visitNotes as PatientEventVisitNotes[];
          console.log('Visit notes array:', notes);
          
          // Sort by date (most recent first) and take the latest one
          const sortedNotes = notes.sort((a, b) => {
            const dateA = new Date(a.createdAt || a.updatedAt || 0).getTime();
            const dateB = new Date(b.createdAt || b.updatedAt || 0).getTime();
            return dateB - dateA; // Descending order (newest first)
          });
          
          const latestNote = sortedNotes[0];
          console.log('Latest visit note:', latestNote);
          
          // Store the ID for updates
          this.createVisitNoteData.id = latestNote.id || null;
          this.createVisitNoteData.reasonForVisit = latestNote.reasonForVisit || '';
          this.createVisitNoteData.medicalHistory = latestNote.medicalHistory || '';
          this.createVisitNoteData.currentStatus = latestNote.currentStatus || '';
          this.createVisitNoteData.plan = latestNote.plan || '';
          this.createVisitNoteData.selectedICDCodesText = latestNote.diagnosis || '';
          this.createVisitNoteData.selectedProcedureCodesText = latestNote.procedures || '';
          
          // Load visit note type - use visitNoteType field (actual field from backend)
          const visitNoteType = latestNote.visitNoteType || latestNote.visitNoteTypeName || '';
          console.log('Visit note type from backend:', visitNoteType);
          
          // Reset all flags first
          this.createVisitNoteData.visitNote = false;
          this.createVisitNoteData.nursingCall = false;
          this.createVisitNoteData.interimAssessment = false;
          this.createVisitNoteData.consultationRequest = false;
          this.createVisitNoteData.finalStatement = false;
          this.createVisitNoteData.consultationResponse = false;
          this.createVisitNoteData.remoteConsulation = false;
          
          if (visitNoteType && visitNoteType.trim() !== '') {
            // Split by comma and check each type (backend returns comma-separated values)
            const typeNames = visitNoteType.split(',').map(t => t.trim().toLowerCase());
            console.log('Parsed visit note types:', typeNames);
            
            typeNames.forEach(typeName => {
              console.log('Checking type:', typeName);
              if (typeName.includes('visit note') || typeName === 'visit note') {
                this.createVisitNoteData.visitNote = true;
                console.log('Set visitNote = true');
              }
              if (typeName.includes('nursing call') || typeName === 'nursing call') {
                this.createVisitNoteData.nursingCall = true;
                console.log('Set nursingCall = true');
              }
              if (typeName.includes('interim assessment') || typeName === 'interim assessment') {
                this.createVisitNoteData.interimAssessment = true;
                console.log('Set interimAssessment = true');
              }
              if (typeName.includes('consultation request') || typeName === 'consultation request') {
                this.createVisitNoteData.consultationRequest = true;
                console.log('Set consultationRequest = true');
              }
              if (typeName.includes('final statement') || typeName === 'final statement') {
                this.createVisitNoteData.finalStatement = true;
                console.log('Set finalStatement = true');
              }
              if (typeName.includes('consultation response') || typeName === 'consultation response') {
                this.createVisitNoteData.consultationResponse = true;
                console.log('Set consultationResponse = true');
              }
              if (typeName.includes('remote consultation') || typeName === 'remote consultation') {
                this.createVisitNoteData.remoteConsulation = true;
                console.log('Set remoteConsulation = true');
              }
            });
            
            console.log('Final visit note type flags:', {
              visitNote: this.createVisitNoteData.visitNote,
              nursingCall: this.createVisitNoteData.nursingCall,
              interimAssessment: this.createVisitNoteData.interimAssessment,
              consultationRequest: this.createVisitNoteData.consultationRequest,
              finalStatement: this.createVisitNoteData.finalStatement,
              consultationResponse: this.createVisitNoteData.consultationResponse,
              remoteConsulation: this.createVisitNoteData.remoteConsulation
            });
          } else {
            console.log('No visit note type string found in backend data');
          }
          console.log('Populated createVisitNoteData:', this.createVisitNoteData);
        } else {
          console.log('No visit notes found, using empty data');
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
        console.log('Quick actions data loaded successfully');
      },
      error: (error) => {
        console.error('Error loading quick actions data:', error);
        // Don't set global error - quick actions data loading is non-critical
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

    // Data is already loaded in ngOnInit via loadQuickActionsData()
    // No need to reload when opening sidebar - just show the form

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
    id: null as string | null, // Track visit note ID for updates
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
  
  // Dynamic specialty data from API
  specialties: Specialty[] = [];
  filterKeys: any[] = [];

  get isCardiologyFilter(): boolean {
    // Check if the selected department is Cardiology using dynamic specialty data
    if (this.selectedDepartmentCode && this.specialties.length > 0) {
      const specialty = this.specialties.find(s => s.specialtyCode === this.selectedDepartmentCode);
      return specialty?.specialtyName?.toLowerCase().includes('cardiology') || 
             specialty?.specialtyCode === 'KAR';
    }
    // Fallback to hardcoded check
    return this.selectedDepartmentCode === 'KAR';
  }

  private isDepartmentMatch(deptCode: string | undefined, departmentName: string | undefined, selectedCode: string): boolean {
    if (!deptCode && !departmentName) return false;
    
    // Direct code match
    if (deptCode === selectedCode) {
      return true;
    }
    
    // Get the selected specialty for enhanced matching
    const selectedSpecialty = this.specialties.find(s => s.specialtyCode === selectedCode);
    if (!selectedSpecialty) {
      // Fallback to simple string matching
      return departmentName?.toLowerCase().includes(selectedCode.toLowerCase()) || false;
    }
    
    const specialtyName = selectedSpecialty.specialtyName?.toLowerCase();
    const specialtyCode = selectedSpecialty.specialtyCode?.toLowerCase();
    const deptNameLower = departmentName?.toLowerCase() || '';
    const deptCodeLower = deptCode?.toLowerCase() || '';
    
    // Check various matching patterns
    const matches = [
      // Direct code matches
      deptCodeLower === specialtyCode,
      deptCodeLower === selectedCode.toLowerCase(),
      
      // Name matches
      deptNameLower.includes(specialtyName || ''),
      specialtyName && deptNameLower.includes(specialtyName),
      
      // Partial name matches
      specialtyName && deptNameLower.includes(specialtyName.split(' ')[0]), // First word
      specialtyName && deptNameLower.includes(specialtyName.replace(/\s+/g, '')), // No spaces
      
      // Acronym matches
      specialtyName && deptNameLower.includes(
        specialtyName.split(' ').map(word => word.charAt(0)).join('')
      ),
      
      // Reverse matching - department name in specialty name
      specialtyName && specialtyName.includes(deptNameLower),
      
      // Common department name variations
      this.checkDepartmentVariations(deptNameLower, specialtyName, specialtyCode)
    ];
    
    return matches.some(match => match);
  }

  private checkDepartmentVariations(deptName: string, specialtyName: string | undefined, specialtyCode: string | undefined): boolean {
    if (!specialtyName && !specialtyCode) return false;
    
    // Common department name mappings
    const departmentMappings: { [key: string]: string[] } = {
      'neurology': ['neu', 'neuro', 'neurological', 'neurologist'],
      'cardiology': ['card', 'cardio', 'cardiovascular', 'cardiac'],
      'radiology': ['rad', 'radio', 'imaging', 'x-ray'],
      'surgery': ['surg', 'surgical', 'operating'],
      'oncology': ['onco', 'cancer', 'tumor', 'malignancy'],
      'ophthalmology': ['ophthal', 'eye', 'vision', 'retina'],
      'pediatrics': ['ped', 'pediatric', 'child', 'infant'],
      'gynecology': ['gyn', 'gyneco', 'obstetrics', 'ob/gyn'],
      'dermatology': ['derm', 'skin', 'cutaneous'],
      'psychiatry': ['psych', 'mental', 'psychiatric']
    };
    
    const specialtyLower = specialtyName?.toLowerCase() || '';
    const codeLower = specialtyCode?.toLowerCase() || '';
    
    // Check if department name matches any variations
    for (const [key, variations] of Object.entries(departmentMappings)) {
      if (specialtyLower.includes(key) || codeLower.includes(key)) {
        return variations.some(variation => deptName.includes(variation));
      }
    }
    
    return false;
  }

  onDepartmentCodeSelected(code: string) {
    this.selectedDepartmentCode = code;
    // Reload appointments with the new department filter
    this.loadAppointments();
    // Load department-specific data
    this.loadDepartmentData();
  }

  // Department panel methods
  getDepartmentName(code: string): string {
    // Use dynamic specialty data if available
    const specialty = this.specialties.find(s => s.specialtyCode === code);
    if (specialty) {
      return specialty.specialtyName;
    }
    
    // Fallback to hardcoded mapping if specialty data not available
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
    console.log('Filtering for department:', this.selectedDepartmentCode);
    console.log('Available specialties:', this.specialties);
    console.log('All data to filter:', allData);
    
    // Filter by department
    let filteredData = allData.filter(item => {
      // Handle both PatientAppointment and PatientEventViewModel types
      let deptCode: string | undefined;
      let departmentName: string | undefined;
      
      if ('doctorDepartment' in item) {
        // PatientAppointment type - extract code from parentheses
        deptCode = item.doctorDepartment?.match(/\(([^)]+)\)/)?.[1];
        departmentName = item.doctorDepartment;
        console.log('PatientAppointment item:', item.doctorDepartment, 'extracted code:', deptCode);
      } else if ('payload' in item && item.payload) {
        // PatientEventViewModel type - check if payload has department info
        const payloadDept = (item.payload as any)?.doctorDepartment;
        departmentName = payloadDept;
        console.log('Full payload:', item.payload);
        console.log('Payload department:', payloadDept);
        
        if (payloadDept) {
          // Try to extract from parentheses first, if not found, use the whole string
          deptCode = payloadDept.match(/\(([^)]+)\)/)?.[1] || payloadDept;
          
          // If we still don't have a code, try to map department names to codes using dynamic specialty data
          if (!deptCode || deptCode === payloadDept) {
            // Use dynamic specialty data for mapping
            const selectedSpecialty = this.specialties.find(s => s.specialtyCode === this.selectedDepartmentCode);
            if (selectedSpecialty) {
              // Check if the department name matches the specialty name
              const specialtyName = selectedSpecialty.specialtyName?.toLowerCase();
              const payloadDeptLower = payloadDept.toLowerCase();
              
              if (specialtyName && payloadDeptLower.includes(specialtyName)) {
                deptCode = selectedSpecialty.specialtyCode;
              } else {
                // Try to find specialty by name matching
                const matchingSpecialty = this.specialties.find(s => 
                  s.specialtyName?.toLowerCase().includes(payloadDeptLower) ||
                  payloadDeptLower.includes(s.specialtyName?.toLowerCase() || '')
                );
                deptCode = matchingSpecialty?.specialtyCode || payloadDept;
              }
            } else {
              deptCode = payloadDept;
            }
          }
        }
        console.log('PatientEventViewModel item payload:', payloadDept, 'extracted code:', deptCode);
      }
      
      // Enhanced matching logic for better department detection
      const matches = this.isDepartmentMatch(deptCode, departmentName, this.selectedDepartmentCode);
      console.log('Item matches department filter:', matches, 'for item:', item);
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

  /**
   * Helper to extract data from API response, handling both { data: ... } and direct object responses
   */
  private extractApiData(obj: any) {
    if (obj && typeof obj === 'object') {
      if ('data' in obj) return obj.data;
      return obj;
    }
    return null;
  }

} 

