import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
import { PatientService, PatientDto, PatientAppointment } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-patient-review',
  standalone: true,
  imports: [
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
    FormsModule,
    AppSelectComponent,
    ExpandToggleButtonComponent,
    AccordianTableComponent,
    CommonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './patient-review.component.html',
  styleUrls: ['./patient-review.component.css']
})
export class PatientReviewComponent implements OnInit {
  patientId: string | null = null;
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
        appointment.type.toLowerCase().includes(searchTermLower) ||
        appointment.department.toLowerCase().includes(searchTermLower) ||
        appointment.date.toLowerCase().includes(searchTermLower) ||
        (appointment.additionalNote || '').toLowerCase().includes(searchTermLower)
      );
    }

    // Filter by selected date
    if (this.selectedDate && this.selectedDate !== 'Kaikki ajanjaksot') {
      const today = new Date();
      const appointmentDate = new Date(filteredAppointments[0]?.date);
      
      switch (this.selectedDate) {
        case 'Viimeiset 7 päivää':
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          filteredAppointments = filteredAppointments.filter(appointment => 
            new Date(appointment.date) >= sevenDaysAgo
          );
          break;
        case 'Viimeiset 30 päivää':
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          filteredAppointments = filteredAppointments.filter(appointment => 
            new Date(appointment.date) >= thirtyDaysAgo
          );
          break;
        case 'Viimeiset 6 kuukautta':
          const sixMonthsAgo = new Date(today.setMonth(today.getMonth() - 6));
          filteredAppointments = filteredAppointments.filter(appointment => 
            new Date(appointment.date) >= sixMonthsAgo
          );
          break;
        case 'Viime vuosi':
          const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1));
          filteredAppointments = filteredAppointments.filter(appointment => 
            new Date(appointment.date) >= oneYearAgo
          );
          break;
      }
    }

    return filteredAppointments.map(appointment => ({
      doctor: appointment.doctorName || '',
      type: appointment.type || '',
      department: appointment.department || '',
      date: appointment.date ? new Date(appointment.date).toISOString().split('T')[0] : '',
      details: appointment.additionalNote || ''
    }));
  }

  dateOptions = [
    'Kaikki ajanjaksot',
    'Viimeiset 7 päivää',
    'Viimeiset 30 päivää',
    'Viimeiset 6 kuukautta',
    'Viime vuosi',
  ];

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService
  ) { }

  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    if (this.patientId) {
      this.loadPatientData();
    } else {
      this.error = 'Patient ID is required';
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

    console.log('Loading appointments for patientId:', this.patientId);
    this.patientService.getPatientAppointments(this.patientId).subscribe({
      next: (data) => {
        console.log('Appointments data received:', JSON.stringify(data, null, 2));
        this.appointments = data;
        console.log('Appointments array after assignment:', JSON.stringify(this.appointments, null, 2));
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
} 