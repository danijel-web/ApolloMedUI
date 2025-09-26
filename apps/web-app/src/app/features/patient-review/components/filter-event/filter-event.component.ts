import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnChanges, SimpleChanges } from '@angular/core';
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
export class FilterEventComponent implements OnInit, OnChanges {
  @Input() selectedDepartmentCode: string = '';
  @Input() specialtyData: any = null; // Dynamic specialty data
  @Output() close = new EventEmitter<void>();
  @Output() openMedicationList = new EventEmitter<void>();

  get isCardiologyFilter(): boolean {
    // Check if the selected department is Cardiology using dynamic specialty data
    if (this.specialtyData && this.selectedDepartmentCode) {
      const specialty = this.specialtyData.find((s: any) => s.specialtyCode === this.selectedDepartmentCode);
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
    const selectedSpecialty = this.specialtyData?.find((s: any) => s.specialtyCode === selectedCode);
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

  screenWidth: number;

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
  showImagingInPreviousEvents = false;
  showImagingInFilterEvents = false;

  @HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
}

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.loadAppointments();
    this.logAppointmentsData();
    console.log('FilterEventComponent - selectedDepartmentCode:', this.selectedDepartmentCode);
    console.log('FilterEventComponent - isCardiologyFilter:', this.isCardiologyFilter);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedDepartmentCode']) {
      console.log('FilterEventComponent - Department changed to:', this.selectedDepartmentCode);
      console.log('FilterEventComponent - isCardiologyFilter:', this.isCardiologyFilter);
      this.loadAppointments();
      this.logAppointmentsData();
    }
  }

  dateOptions = [
    'ALL_TIME_RANGES',
    'LAST_7_DAYS',
    'LAST_30_DAYS',
    'LAST_6_MONTHS',
    'LAST_YEAR',
  ];

  filterKeys: any[] = [];

  get dynamicFilterKeys() {
    // Use dynamic specialty data if available, otherwise fallback to hardcoded
    if (this.specialtyData && this.specialtyData.length > 0) {
      return this.specialtyData.map((specialty: any) => ({
        code: specialty.specialtyCode,
        name: specialty.specialtyName,
        color: specialty.specialtyColor || 'text-[var(--color-content_24)]'
      }));
    }
    // Fallback to hardcoded filterKeys
    return [{ code: 'YLE', name: 'GENERAL_MEDICINE', color: 'text-[var(--color-content_24)]' },
        { code: 'TYÖ', name: 'OCCUPATIONAL_HEALTH_CARE', color: 'text-[var(--color-content_24)]'},
        { code: 'SIS', name: 'INTERNAL_MEDICINE', color: 'text-[var(--color-content_24)]'},
        { code: 'KAR', name: 'CARDIOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'KEU', name: 'PULMONARY_DISEASES', color: 'text-[var(--color-content_24)]'},
        { code: 'NEU', name: 'NEUROLOGY', color: 'text-[var(--color-content_25)]'},
        { code: 'LAS', name: 'PEDIATRICS', color: 'text-[var(--color-content_26)]'},
        { code: 'NAI', name: 'GYNECOLOGY_AND_OBSTETRICS', color: 'text-[var(--color-content_27)]'},
        { code: 'SIL', name: 'OPHTHALMOLOGY', color: 'text-[var(--color-content_26)]'},
        { code: 'KNK', name: 'EAR_NOSE_AND_THROAT_DISEASES', color: 'text-[var(--color-content_28)]'},
        { code: 'FON', name: 'PHONIATRICS', color: 'text-[var(--color-content_28)]'},
        { code: 'IHO', name: 'DERMATOLOGY_AND_ALLERGLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'ONK', name: 'ONCOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'GER', name: 'GERIATRICS', color: 'text-[var(--color-content_24)]'},
        { code: 'PSY', name: 'PSYCHIATRY', color: 'text-[var(--color-content_29)]'},
        { code: 'KIR', name: 'SURGERY', color: 'text-[var(--color-content_30)]'},
        { code: 'NKIR', name: 'NEUROSURGERY', color: 'text-[var(--color-content_30)]'},
        { code: 'AKU', name: 'EMERGENCY_MEDICINE', color: 'text-[var(--color-content_31)]'},
        { code: 'ANE', name: 'ANESTHESIOLOGY_AND_INTENSIVE_CARE', color: 'text-[var(--color-content_31)]'},
        { code: 'KLF', name: 'CLINICAL_PHYSIOLOGY_AND_NUCLEAR_MEDICINE', color: 'text-[var(--color-content_24)]'},
        { code: 'KNF', name: 'CLINICAL_NEUROPHYSIOLOGY', color: 'text-[var(--color-content_25)]'},
        { code: 'PAT', name: 'PATHOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'RAD', name: 'RADIOLOGY', color: 'text-[var(--color-content_32)]'},
        { code: 'PER', name: 'MEDICAL_GENETICS', color: 'text-[var(--color-content_24)]'},
        { code: 'OIK', name: 'FORENSIC_MEDICINE', color: 'text-[var(--color-content_31)]'}];
  }

  

  showLabResultsInPreviousEventsClick() {
    this.showLabResultsInPreviousEvents = !this.showLabResultsInPreviousEvents;
  }

  showImagingInPreviousEventsClick() {
    this.showImagingInPreviousEvents = !this.showImagingInPreviousEvents;
    console.log('Imaging filter toggled:', this.showImagingInPreviousEvents);
  }

  private loadAppointments(): void {
    if (!this.patientId) return;
    
    this.patientService.getPatientAppointments(this.patientId, this.selectedDepartmentCode).subscribe({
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
      console.log('Filtering by lab results, current appointments:', filteredAppointments.length);
      const beforeFilter = filteredAppointments.length;
      filteredAppointments = filteredAppointments.filter(appointment => {
        const eventType = appointment.eventType?.toLowerCase() || '';
        const isLabResult = eventType.includes('laboratory') || 
                           eventType.includes('lab') ||
                           eventType === 'laboratory referral' ||
                           eventType === 'lab referral' ||
                           eventType === '3'; // Keep numeric code as fallback
        console.log('Appointment eventType:', appointment.eventType, 'isLabResult:', isLabResult);
        return isLabResult;
      });
      console.log('After lab results filter:', filteredAppointments.length, 'removed:', beforeFilter - filteredAppointments.length);
    }

    // Filter by imaging results
    if(this.showImagingInPreviousEvents) {
      console.log('Filtering by imaging, current appointments:', filteredAppointments.length);
      const beforeFilter = filteredAppointments.length;
      filteredAppointments = filteredAppointments.filter(appointment => {
        // Look for exact match with "Imaging" event type
        const eventType = appointment.eventType?.toLowerCase() || '';
        const isImaging = eventType === 'imaging' || 
                         eventType.includes('imaging') ||
                         appointment.eventType === 'Imaging';
        console.log('Appointment eventType:', appointment.eventType, 'isImaging:', isImaging);
        return isImaging;
      });
      console.log('After imaging filter:', filteredAppointments.length, 'removed:', beforeFilter - filteredAppointments.length);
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

    // Start with the same base data as the left panel (tableData)
    let filteredAppointments = [...this.appointments];

    // Apply the same search and date filtering as the left panel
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

    // Filter by lab results
    if(this.showLabResultsInFilterEvents) {
      console.log('Filtering by lab results (right panel), current appointments:', filteredAppointments.length);
      const beforeFilter = filteredAppointments.length;
      filteredAppointments = filteredAppointments.filter(appointment => {
        const eventType = appointment.eventType?.toLowerCase() || '';
        const isLabResult = eventType.includes('laboratory') || 
                           eventType.includes('lab') ||
                           eventType === 'laboratory referral' ||
                           eventType === 'lab referral' ||
                           eventType === '3'; // Keep numeric code as fallback
        console.log('Appointment eventType (right panel):', appointment.eventType, 'isLabResult:', isLabResult);
        return isLabResult;
      });
      console.log('After lab results filter (right panel):', filteredAppointments.length, 'removed:', beforeFilter - filteredAppointments.length);
    }

    // Filter by imaging results
    if(this.showImagingInFilterEvents) {
      console.log('Filtering by imaging (right panel), current appointments:', filteredAppointments.length);
      const beforeFilter = filteredAppointments.length;
      filteredAppointments = filteredAppointments.filter(appointment => {
        // Look for exact match with "Imaging" event type
        const eventType = appointment.eventType?.toLowerCase() || '';
        const isImaging = eventType === 'imaging' || 
                         eventType.includes('imaging') ||
                         appointment.eventType === 'Imaging';
        console.log('Appointment eventType (right panel):', appointment.eventType, 'isImaging:', isImaging);
        return isImaging;
      });
      console.log('After imaging filter (right panel):', filteredAppointments.length, 'removed:', beforeFilter - filteredAppointments.length);
    }

    // Filter by selected date (same logic as left panel)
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

    // Dynamic filtering based on selected department code
    let data = filteredAppointments.filter(appointment => {
      if (!this.selectedDepartmentCode) {
        return true; // Show all if no department selected
      }
      
      // Use enhanced matching logic
      return this.isDepartmentMatch(
        appointment.doctorDepartment,
        appointment.doctorDepartment,
        this.selectedDepartmentCode
      );
    });

    return data;
  }

  showLabResultsInFilterEventsClick() {
    this.showLabResultsInFilterEvents = !this.showLabResultsInFilterEvents;
  }

  showImagingInFilterEventsClick() {
    this.showImagingInFilterEvents = !this.showImagingInFilterEvents;
    console.log('Imaging filter (right panel) toggled:', this.showImagingInFilterEvents);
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

  // Debug method to help understand the data structure
  logAppointmentsData() {
    if (this.appointments && this.appointments.length > 0) {
      console.log('Sample appointment data:', this.appointments[0]);
      console.log('Total appointments:', this.appointments.length);
      console.log('Selected department code:', this.selectedDepartmentCode);
      console.log('All event types:', this.appointments.map(a => a.eventType));
      console.log('Unique event types:', [...new Set(this.appointments.map(a => a.eventType))]);
    }
  }
} 