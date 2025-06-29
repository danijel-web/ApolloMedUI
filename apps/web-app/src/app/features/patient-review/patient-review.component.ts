import { Component, OnInit } from '@angular/core';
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
import { MedicationListComponent } from './components/medication-list/medication-list.component';
import { StatementComponent } from './components/statement/statement.component';
import { CertificateComponent } from './components/certificate/certificate.component';
import { MakeReferralComponent } from './components/make-referral/make-referral.component';
import { CreateCertificateComponent } from './components/create-certificate/create-certificate.component';
import { CreateVisitTextComponent } from './components/create-visit-text/create-visit-text.component';
import { MedicationComponent } from './components/medication/medication.component';
import { PrescriptionComponent } from './components/prescription/prescription.component';
import { CreatePrescriptionComponent } from './components/create-prescription/create-prescription.component';
import { LaboratoryReferralComponent } from './components/laboratory-referral/laboratory-referral.component';
import { ImageReferralComponent } from './components/image-referral/image-referral.component';
import { RegulationComponent } from './components/regulation/regulation.component';
import { WayYouGoComponent } from './components/way-you-go/way-you-go.component';
import { PatientService, PatientDto, PatientAppointment } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';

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
    MedicationListComponent,
    StatementComponent,
    CertificateComponent,
    MakeReferralComponent,
    MedicationComponent,
    PrescriptionComponent,
    CreatePrescriptionComponent,
    CreateVisitTextComponent,
    CreateCertificateComponent,
    LaboratoryReferralComponent,
    ImageReferralComponent,
    RegulationComponent,
    WayYouGoComponent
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
  isRightSidebarOpen = false;
  activeSidebarContent: 'statement' | 'certificate' | 'make_referral' | 'medication' | 'prescription' | 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'medication_list' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'regulations' | null = null;
  sidebarTitle = '';
  currentOpenSidebar: 'statement' | 'certificate' | 'make_referral' | 'medication' | 'prescription' | 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'medication_list' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'regulations' | null = null;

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
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId');
    if (this.patientId) {
      this.loadPatientData();
    } else {
      this.error = 'Patient ID is required';
    }

    // Check if there's a shortcut destination in localStorage
    const stDest = localStorage.getItem('shortcut_destination');
    if (stDest) {
      // Add a small delay to ensure animation works
      setTimeout(() => {
        switch (stDest) {
          case 'statement':
            this.openRightSidebar(stDest);
            break;
          case 'certificate':
            this.openRightSidebar(stDest);
            break;
          case 'make_referral':
            this.openRightSidebar(stDest);
            break;
          case 'medication':
            this.openRightSidebar(stDest);
            break;
          case 'prescription':
            this.openRightSidebar(stDest);
            break;
          case 'create_visit_text':
            this.openRightSidebar(stDest);
            break;
          case 'create_certificate':
            this.openRightSidebar(stDest);
            break;
          case 'way_you_go':
            this.openRightSidebar(stDest);
            break;
          case 'medication_list':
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
          case 'regulations':
            this.openRightSidebar(stDest);
            break;
            
            
            
        }
        // Clear the destination after using it
        localStorage.removeItem('shortcut_destination');
      }, 100); // Small delay to ensure animation works
    }
  }

  private loadPatientData(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientReview(this.patientId!).subscribe({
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

  private loadAppointments(): void {
    if (!this.patientId) return;

    // console.log('Loading appointments for patientId:', this.patientId);
    this.patientService.getPatientAppointments(this.patientId).subscribe({
      next: (data) => {
        // console.log('Appointments data received:', JSON.stringify(data));
        this.appointments = data;
        // console.log('Appointments array after assignment:', JSON.stringify(this.appointments));
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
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

  viewPatientProfile() {
		if (this.patientId) {
			this.router.navigate(['/patient-profile', this.patientId]);
		}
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

  openRightSidebar(content: 'statement' | 'certificate' | 'make_referral' | 'medication' | 'prescription' | 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'medication_list' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'regulations' | 'create_visit_text' | 'create_certificate' | 'make_referral' | 'medication_list' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'regulations') {
    this.currentOpenSidebar = content;
    this.activeSidebarContent = content;
    this.isRightSidebarOpen = true;

    // Set the title based on the content
    switch (content) {
      case 'statement':
        this.sidebarTitle = 'Statement';
        break;
      case 'certificate':
        this.sidebarTitle = 'Certificate';
        break;
      case 'make_referral':
        this.sidebarTitle = 'Make a referral';
        break;
      
      case 'medication':
        this.sidebarTitle = 'Medication';
        break;
      case 'prescription':
        this.sidebarTitle = 'Prescription';
        break;
      case 'create_visit_text':
        this.sidebarTitle = 'Create a visit text';
        break;
      case 'create_certificate':
        this.sidebarTitle = 'Create a certificate';
        break;    
      case 'way_you_go':
        this.sidebarTitle = 'The way you go';
        break;
      case 'medication_list':
        this.sidebarTitle = 'Medication list';
        break;
      case 'create_prescription':
        this.sidebarTitle = 'Create a prescription';
        break;
      case 'laboratory_referral':
        this.sidebarTitle = 'Laboratory referral';
        break;
      case 'imaging_referral':
        this.sidebarTitle = 'Imaging referral';
        break;
      case 'regulations':
        this.sidebarTitle = 'Regulations';
        break;
    }
  }

  closeRightSidebar() {
    this.isRightSidebarOpen = false;
    this.activeSidebarContent = null;
    this.currentOpenSidebar = null;
  }

  // Add a method to handle external sidebar opening
  setCurrentSidebar(content: 'statement' | 'certificate' | 'make_referral' | 'medication' | 'prescription' | 'create_visit_text' | 'create_certificate' | 'way_you_go' | 'medication_list' | 'create_prescription' | 'laboratory_referral' | 'imaging_referral' | 'regulations' | null) {
    if (content) {
      this.openRightSidebar(content);
    } else {
      this.closeRightSidebar();
    }
  }
} 