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
import { PatientService, PatientDto, PatientAppointment } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { TravelReimbursementFormComponent } from './components/travel-reimbursement-form/travel-reimbursement-form.component';
import { DrivesLicenseCertificateComponent } from './components/drives-license-certificate/drives-license-certificate.component';
import { ExaminationTreatmentKelaComponent } from './components/examination-treatment-kela/examination-treatment-kela.component';
import { StatementTreatmentKelaComponent } from './components/statement-treatment-kela/statement-treatment-kela.component';
import { AppMultiSelectComponent } from '../../shared/components/app-multi-select/app-multi-select.component';
import { AppDatePickerComponent } from '../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar/progress-bar.component';
import { TestInteractionsComponent } from './components/test-interactions/test-interactions.component';
import { CloseEventModalComponent } from './components/modal/close-event/close-event-modal.component';
import { ConfirmCloseEventModalComponent } from './components/modal/confirm-close-event/confirm-close-event-modal.component';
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
    AppMultiSelectComponent,
    AppDatePickerComponent,
    AppInputComponent,
    ProgressBarComponent,
    TestInteractionsComponent,
    CloseEventModalComponent,
    ConfirmCloseEventModalComponent
  ],
  templateUrl: './patient-review.component.html',
  styleUrls: ['./patient-review.component.css']
})
export class PatientReviewComponent implements OnInit {
  patientId: string | null = null;
  eventId: string | null = null;
  patient: PatientDto | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  public searchTerm: string = '';
  filters = ['Laboratoriotulokset', 'Kuvantamislausunnot', 'Lääkelista', 'Lähetteet', 'Toimenpiteet', 'Loppuarviot'];
  activeFilters = ['Laboratoriotulokset', 'Kuvantamislausunnot'];
  appointments: PatientAppointment[] = [];
  public selectedDate: string | null = null;
  public isExpanded: boolean = false;
  public expandedIndexes: number[] = [];
  isSidebarOpen: boolean = false;
  isRightSidebarOpen: boolean = false;
  activeSidebarContent: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d'| 'test_interactions' | null = null;
  sidebarTitle = '';
  currentOpenSidebar: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions' | null = null;
  showMore = false;
  openPatientInfo : boolean = false;
  openPatientDiag : boolean = false;
  showTestOrderModal = false;
  showAddMedicineModal = false;
  showMobileMedicalSidebar = false;
  filterText: string = '';
  showCloseEventModal = false;
  showConfirmCloseEventModal = false;
  showAlert = false;

  @Output() selectedChange = new EventEmitter<string[]>();
  testOrderOptions: {title: string, value: string, desc: string}[] = [
    {title: 'Blood test package', value: 'blood_test_package', desc: '(hemoglobin, red blood cells, white blood cells, platelets, cholesterol levels, glucose levels, liver values, kidney values)'},
    {title: 'Urine test kit', value: 'urine_test_kit', desc: '(urine culture, protein content, gulcose, red blood cells, white blood cells, pH values, density)'},
    {title: 'Blood pressure package', value: 'blood_pressure_package', desc: '(blood pressure measurement, heart rate, electrocardiogram (EGC), cardiovascular risk assessment)'},
    {title: 'Abdominal pain package', value: 'abdominal_pain_package', desc: '(liver values, kidney values, abdominal ultrasound, amylase, lipase, C-reactive protein (CRP))'},
  ];
  selectedTestOrder: string[] = [];
  isOpen = false;

  drugGroup_all: boolean = false;
  drugGroup_antibiotics: boolean = false;
  drugGroup_heartMedicines: boolean = false;
  drugGroup_farmacaFennia: boolean = false;

  selfDeterminded_all: boolean = false;
  selfDeterminded_selfDetermined: boolean = false;
  selfDeterminded_confirmedByDoctor: boolean = false;
  selfDeterminded_awaitingRevision: boolean = false;
  selfDeterminded_discontinuedByPatient: boolean = false;

  duration_all: boolean = false;
  duration_brief: boolean = false;
  duration_prolonged: boolean = false;
  duration_temporary: boolean = false;
  duration_continuous: boolean = false;

  routeOfAdministration_orally: boolean = false;
  routeOfAdministration_injection: boolean = false;
  routeOfAdministration_locally: boolean = false;
  routeOfAdministration_inhaling: boolean = false;
  routeOfAdministration_familyBusiness: boolean = false;
  routeOfAdministration_skinSurgery: boolean = false;

  lastModified_all: boolean = false;
  lastModified_lastWeek: boolean = false;
  lastModified_lastMonth: boolean = false;
  lastModified_last3Months: boolean = false;
  lastModified_lastYear: boolean = false;
  lastModified_customInterval: boolean = false;
  lastModifiedDate: string = '';

  accordingToDG: string = '';
  dg: string = '';
  moreInformation: string = '';
  timeInterval: string = '';
  startDate: string = '';
  
  // Add Medicine Modal Table Data
  addMedicineTableData = [
    { checked: false, color: '#FF0000', medicine: 'Aspirin', table: '2.5mg', year: '1x1', route: 'PO', annosraja: 50, status: 'permant' },
    { checked: false, color: '#00FF00', medicine: 'Paracetamol', table: '100mg', year: '1x1', route: 'PO', annosraja: 30, status: 'Temporary' },
    { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 1, status: 'If necessary' },
    { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 99, status: 'If necessary' }
  ];

  hoveredRowIndex: number | null = null;

  openMedication: boolean = false;

  windowWidth: number = window.innerWidth;


  selectOption(selectedValue: string) {
    const idx = this.selectedTestOrder.indexOf(selectedValue);
    if (idx > -1) {
      this.selectedTestOrder = this.selectedTestOrder.filter(v => v !== selectedValue);
    } else {
      this.selectedTestOrder = [...this.selectedTestOrder, selectedValue];
    }
    this.selectedChange.emit(this.selectedTestOrder);
  }

  isChecked(selectedValue: string): boolean {
    return this.selectedTestOrder.includes(selectedValue);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.app-multi-select-dropdown')) {
      this.isOpen = false;
    }
  }

  get tableData() {
    if (!this.appointments || !Array.isArray(this.appointments)) {
      return [];
    }

    let filteredAppointments = this.appointments;

    // Filter by search term
    if (this.searchTerm) {
      const searchTermLower = this.searchTerm.toLowerCase();
      filteredAppointments = filteredAppointments.filter(appointment =>
        appointment.doctorName.toLowerCase().includes(searchTermLower) ||
        appointment.eventType.toLowerCase().includes(searchTermLower) ||
        appointment.doctorDepartment.toLowerCase().includes(searchTermLower) ||
        appointment.appointmentDateTime.toLowerCase().includes(searchTermLower) ||
        (appointment.note || '').toLowerCase().includes(searchTermLower)
      );
    }

    // Filter by selected date
    if (this.selectedDate && this.selectedDate !== 'Kaikki ajanjaksot') {
      const today = new Date();
      const appointmentDate = new Date(filteredAppointments[0]?.appointmentDateTime);

      switch (this.selectedDate) {
        case 'Viimeiset 7 päivää':
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sevenDaysAgo
          );
          break;
        case 'Viimeiset 30 päivää':
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= thirtyDaysAgo
          );
          break;
        case 'Viimeiset 6 kuukautta':
          const sixMonthsAgo = new Date(today.setMonth(today.getMonth() - 6));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sixMonthsAgo
          );
          break;
        case 'Viime vuosi':
          const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= oneYearAgo
          );
          break;
      }
    }

    return filteredAppointments.map(appointment => ({
      doctor: appointment.doctorName || '',
      eventType: appointment.eventType || '',
      doctorDepartment: appointment.doctorDepartment || '',
      appointmentDateTime: appointment.appointmentDateTime ? new Date(appointment.appointmentDateTime).toISOString().split('T')[0] : '',
      note: appointment.note || ''
    }));
  }

  dateOptions = [
    'ALL_TIME_RANGES',
    'LAST_7_DAYS',
    'LAST_30_DAYS',
    'LAST_6_MONTHS',
    'LAST_YEAR',
  ];

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // this.patientId = this.route.snapshot.paramMap.get('patientId');
    // this.eventId = this.route.snapshot.paramMap.get('eventId');
    this.patientId = '131185-123A';
    this.eventId = '394831-DDL-12';
    // if (this.patientId) {
      this.loadPatientData();
    // } else {
    //   this.error = 'Patient ID is required';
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

    this.patient = {
      id: 1,
      fullName: 'John Doe',
      patientId: '131185-123A',
      birthday: '1990-01-01',
      gender: 'Male',
      phoneNumber: '1234567890',  
      city: 'Helsinki', 
      language: 'Finnish',
      isActive: true,
      createdAt: '2021-01-01',
      updatedAt: '2021-01-01',
      bloodGroup: 'A+', 
      diagnoses: 'Fever',
      hypersensitivity: 'Penicillin',
      treatmentLimitations: 'None',
      foreignObjects: 'None',
      risksOfInfection: 'None',
      height: 180,
      weight: 70,
      bmi: 24.5,
    };
    this.loadAppointments();
    this.isLoading = false;
    
    // this.patientService.getPatientReview(this.patientId!).subscribe({
    //   next: (data) => {
    //     this.patient = data;
    //     this.loadAppointments();
    //     this.isLoading = false;
    //   },
    //   error: (error) => {
    //     console.error('Error loading patient data:', error);
    //     this.error = 'Failed to load patient data. Please try again later.';
    //     this.isLoading = false;
    //   }
    // });
  }

  private loadAppointments(): void {
    if (!this.patientId) return;

    this.appointments = [];
    

    // console.log('Loading appointments for patientId:', this.patientId);
    // this.patientService.getPatientAppointments(this.patientId).subscribe({
    //   next: (data) => {
    //     // console.log('Appointments data received:', JSON.stringify(data));
    //     this.appointments = data;
    //     // console.log('Appointments array after assignment:', JSON.stringify(this.appointments));
    //   },
    //   error: (error) => {
    //     console.error('Error loading appointments:', error);
    //   }
    // });
  }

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

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    console.log('searchTerm updated:', value);
  }

  onSelectDateChange(value: any) {
    this.selectedDate = value;
    console.log('Date changed:', value);
  }

  onExpandToggle(state: boolean) {
    this.isExpanded = state;
    if (state) {
      this.expandedIndexes = this.appointments.map((_, i) => i);
    } else {
      this.expandedIndexes = [];
    }
  }

  onExpandedIndexesChange(indexes: number[]) {
    this.expandedIndexes = indexes;
    this.isExpanded = indexes.length === this.appointments.length;
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }

  navigateToPatient() {
    if (this.patientId) {
      console.log('Navigating to patient:', this.patientId);
      this.router.navigate(['/patient-review', this.patientId]);
    }
  }

  openRightSidebar(content: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions') {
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

  // Add a method to handle external sidebar opening
  setCurrentSidebar(content: 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'medical_certificate_a' | 'medical_certificate_b' | 'medical_certificate_c' | 'travel_reimbursement_form' | 'drivers_license_certificate' | 'examination_treatment_certificate_kela' | 'statement_treatment_fees_kela' | 'medical_certificate_d' | 'test_interactions' | null) {
    if (content) {
      this.openRightSidebar(content);
    } else {
      this.closeRightSidebar();
    }
  }

  // Add a getter for dynamic right sidebar width
  get rightSidebarWidth(): string {

      if(this.currentOpenSidebar === 'examination_treatment_certificate_kela' || this.currentOpenSidebar === 'statement_treatment_fees_kela') {
        return 'calc(100vw - 100px)';
      } else if(this.currentOpenSidebar === null){
        return '0';
      } else if(this.windowWidth < 1024) {
        return '300px';
      } else {
        return '612px';
      }
  }

  showLeftSidebar() {
    this.isSidebarOpen = true;
  }

  openPatientInfoSidebar() {
    this.openPatientInfo = true;
  }

  openPatientDiagSidebar() {
    this.openPatientDiag = true;
  }

  closePatientInfoSidebar() {
    this.openPatientInfo = false;
  }

  closePatientDiagSidebar() {
    this.openPatientDiag = false;
  }

  onOpenTestOrderModal() {
    this.showTestOrderModal = true;
  }

  closeTestOrderModal() {
    this.showTestOrderModal = false;
  }

  onOpenAddMedicineModal() {
    this.showAddMedicineModal = true;
  }

  closeAddMedicineModal() {
    this.showAddMedicineModal = false;
  }

  openMedicationList() {
    this.openMedication = !this.openMedication;
  }

  onOpenCloseEventModal() {
    this.showCloseEventModal = true;
    this.showMobileMedicalSidebar = false;
    
  }

  onCloseCloseEventModal() {
    this.showCloseEventModal = false;
  }

  onConfirmCloseEvent() {
    // Add your event closing logic here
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




} 

