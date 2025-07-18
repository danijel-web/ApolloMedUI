import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppSelectComponent } from '../../components/app-select/app-select.component';
import { ExpandToggleButtonComponent } from './components/expand-button/expand-toggle-button.component';
import { AccordianTableComponent } from './components/accordian-table/accordian-table.component';
import {PatientAppointment } from '../../../../services/patient/patient.service';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../../services/patient/patient.service';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-filter-event',
  standalone: true,
  imports: [CommonModule, TranslateModule, MatCardModule, FormsModule, MatIconModule, AppSelectComponent, ExpandToggleButtonComponent, AccordianTableComponent, AppInputComponent],
  templateUrl: './filter-event.component.html',
  styleUrls: ['./filter-event.component.css']
})
export class FilterEventComponent {
  @Input() selectedDepartmentCode: string = '';
  @Output() close = new EventEmitter<void>();
  @Output() openMedicationList = new EventEmitter<void>();
  public historySearchTerm: string = '';
  public historySelectedDate: string | null = null;
  public isHistoryExpanded: boolean = false;
  public historyExpandedIndexes: number[] = [];

  public filterSearchTerm: string = '';
  public filterSelectedDate: string | null = null;
  public isFilterExpanded: boolean = false;
  public filterExpandedIndexes: number[] = [];
  appointments: PatientAppointment[] = [];
  patientId = this.route.snapshot.paramMap.get('patientId');
  showLabResultsInPreviousEvents = false;
  showLabResultsInFilterEvents = false;

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router
  ) { }

  dateOptions = [
    'ALL_TIME_RANGES',
    'LAST_7_DAYS',
    'LAST_30_DAYS',
    'LAST_6_MONTHS',
    'LAST_YEAR',
  ];

  filterKeys = [{ code: 'YLE', name: 'GENERAL_MEDICINE', color: 'text-[#FFA500]' },
        { code: 'TYÖ', name: 'OCCUPATIONAL_HEALTH_CARE', color: 'text-[#FFA500]'},
        { code: 'SIS', name: 'INTERNAL_MEDICINE', color: 'text-[#FFA500]'},
        { code: 'KAR', name: 'CARDIOLOGY', color: 'text-[#FFA500]'},
        { code: 'KEU', name: 'PULMONARY_DISEASES', color: 'text-[#FFA500]'},
        { code: 'NEU', name: 'NEUROLOGY', color: 'text-[#4CAF50]'},
        { code: 'LAS', name: 'PEDIATRICS', color: 'text-[#5B9BD5]'},
        { code: 'NAI', name: 'GYNECOLOGY_AND_OBSTETRICS', color: 'text-[#F7A8B8]'},
        { code: 'SIL', name: 'OPHTHALMOLOGY', color: 'text-[#5B9BD5]'},
        { code: 'KNK', name: 'EAR_NOSE_AND_THROAT_DISEASES', color: 'text-[#F1C40F]'},
        { code: 'FON', name: 'PHONIATRICS', color: 'text-[#F1C40F]'},
        { code: 'IHO', name: 'DERMATOLOGY_AND_ALLERGLOGY', color: 'text-[#FFA500]'},
        { code: 'ONK', name: 'ONCOLOGY', color: 'text-[#FFA500]'},
        { code: 'GER', name: 'GERIATRICS', color: 'text-[#FFA500]'},
        { code: 'PSY', name: 'PSYCHIATRY', color: 'text-[#7F8C8D]'},
        { code: 'KIR', name: 'SURGERY', color: 'text-[#8E735B]'},
        { code: 'NKIR', name: 'NEUROSURGERY', color: 'text-[#8E735B]'},
        { code: 'AKU', name: 'EMERGENCY_MEDICINE', color: 'text-[#E74C3C]'},
        { code: 'ANE', name: 'ANESTHESIOLOGY_AND_INTENSIVE_CARE', color: 'text-[#E74C3C]'},
        { code: 'KLF', name: 'CLINICAL_PHYSIOLOGY_AND_NUCLEAR_MEDICINE', color: 'text-[#FFA500]'},
        { code: 'KNF', name: 'CLINICAL_NEUROPHYSIOLOGY', color: 'text-[#4CAF50]'},
        { code: 'PAT', name: 'PATHOLOGY', color: 'text-[#FFA500]'},
        { code: 'RAD', name: 'RADIOLOGY', color: 'text-[#2ECC71]'},
        { code: 'PER', name: 'MEDICAL_GENETICS', color: 'text-[#FFA500]'},
        { code: 'OIK', name: 'FORENSIC_MEDICINE', color: 'text-[#E74C3C]'}]

  
  ngOnInit(): void {
    this.loadAppointments();
  }

  showLabResultsInPreviousEventsClick() {
    this.showLabResultsInPreviousEvents = !this.showLabResultsInPreviousEvents;
  }

  private loadAppointments(): void {
    if (!this.patientId) return;
    
    this.patientService.getPatientAppointments(this.patientId).subscribe({
      next: (data) => {
        this.appointments = data;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
  }

  onHistorySearchTermChange(value: string) {
    this.historySearchTerm = value;
  }

  onHistorySelectDateChange(value: any) {
    this.historySelectedDate = value;
  }

  onHistoryExpandToggle(state: boolean) {
    this.isHistoryExpanded = state;
    if (state) {
      this.historyExpandedIndexes = this.appointments.map((_, i) => i);
    } else {
      this.historyExpandedIndexes = [];
    }
  }

  onFilterSearchTermChange(value: string) {
    this.filterSearchTerm = value;
  }

  onFilterSelectDateChange(value: any) {
    this.filterSelectedDate = value;
  }

  onFilterExpandToggle(state: boolean) {
    this.isFilterExpanded = state;
    if (state) {
      this.filterExpandedIndexes = this.appointments.map((_, i) => i);
    } else {
      this.filterExpandedIndexes = [];
    }
  }

  get tableData() {
    if (!this.appointments || !Array.isArray(this.appointments)) {
      return [];
    }

    let filteredAppointments = this.appointments;

    // Filter by search term
    if (this.historySearchTerm) {
      const searchTermLower = this.historySearchTerm.toLowerCase();
      filteredAppointments = filteredAppointments.filter(appointment =>
        appointment.doctorName.toLowerCase().includes(searchTermLower) ||
        appointment.eventType.toLowerCase().includes(searchTermLower) ||
        appointment.doctorDepartment.toLowerCase().includes(searchTermLower) ||
        appointment.appointmentDateTime.toLowerCase().includes(searchTermLower)
      );
    }

    // Filter by lab results
    if(this.showLabResultsInPreviousEvents) {
      filteredAppointments = filteredAppointments.filter(appointment => appointment.eventType === '3');
    }

    // Filter by selected date
    if (this.historySelectedDate && this.historySelectedDate !== 'ALL_TIME_RANGES') {
      const today = new Date();

      switch (this.historySelectedDate) {
        case 'LAST_7_DAYS':
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sevenDaysAgo
          );
          break;
        case 'LAST_30_DAYS':
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= thirtyDaysAgo
          );
          break;
        case 'LAST_6_MONTHS':
          const sixMonthsAgo = new Date(today.setMonth(today.getMonth() - 6));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sixMonthsAgo
          );
          break;
        case 'LAST_YEAR':
          const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= oneYearAgo
          );
          break;
      }
    }

    filteredAppointments.sort((a, b) => {
      const dateA = new Date(a.appointmentDateTime);
      const dateB = new Date(b.appointmentDateTime);
      return dateB.getTime() - dateA.getTime();
    });

    return filteredAppointments;
  }

  get filterTableData() {
    if (!this.appointments || !Array.isArray(this.appointments)) {
      return [];
    }

    let filteredAppointments = this.appointments;

    // Filter by search term
    if (this.filterSearchTerm) {
      const searchTermLower = this.filterSearchTerm.toLowerCase();
      filteredAppointments = filteredAppointments.filter(appointment =>
        appointment.doctorName.toLowerCase().includes(searchTermLower) ||
        appointment.eventType.toLowerCase().includes(searchTermLower) ||
        appointment.doctorDepartment.toLowerCase().includes(searchTermLower) ||
        appointment.appointmentDateTime.toLowerCase().includes(searchTermLower)
      );
    }



    // filter by lab results
    if(this.showLabResultsInFilterEvents) {
      filteredAppointments = filteredAppointments.filter(appointment => appointment.eventType === '3');
    }

    // Filter by selected date
    if (this.filterSelectedDate && this.filterSelectedDate !== 'ALL_TIME_RANGES') {
      const today = new Date();

      switch (this.filterSelectedDate) {
        case 'LAST_7_DAYS':
          const sevenDaysAgo = new Date(today.setDate(today.getDate() - 7));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sevenDaysAgo
          );
          break;
        case 'LAST_30_DAYS':
          const thirtyDaysAgo = new Date(today.setDate(today.getDate() - 30));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= thirtyDaysAgo
          );
          break;
        case 'LAST_6_MONTHS':
          const sixMonthsAgo = new Date(today.setMonth(today.getMonth() - 6));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= sixMonthsAgo
          );
          break;
        case 'LAST_YEAR':
          const oneYearAgo = new Date(today.setFullYear(today.getFullYear() - 1));
          filteredAppointments = filteredAppointments.filter(appointment =>
            new Date(appointment.appointmentDateTime) >= oneYearAgo
          );
          break;
      }
    }

    filteredAppointments.sort((a, b) => {
      const dateA = new Date(a.appointmentDateTime);
      const dateB = new Date(b.appointmentDateTime);
      return dateB.getTime() - dateA.getTime();
    });

    let data = filteredAppointments.filter(appointment => appointment.doctorDepartment.includes(this.selectedDepartmentCode));

    return data;
  }

  showLabResultsInFilterEventsClick() {
    this.showLabResultsInFilterEvents = !this.showLabResultsInFilterEvents;
  }

  onHistoryExpandedIndexesChange(indexes: number[]) {
    this.historyExpandedIndexes = indexes;
    this.isHistoryExpanded = indexes.length === this.appointments.length;
  }

  onFilterExpandedIndexesChange(indexes: number[]) {
    this.filterExpandedIndexes = indexes;
    this.isFilterExpanded = indexes.length === this.appointments.length;
  }

  tableTitle(selectedDepartmentCode: string) {
    const filterKey = this.filterKeys.find(key => key.code === selectedDepartmentCode);
    return filterKey ? filterKey.name : '';
  }

  onClose() {
    this.close.emit();
  }

  openMedicationListClick() {
    this.openMedicationList.emit();
  }
} 