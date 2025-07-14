import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { ProgressBarComponent } from '../../../../shared/components/progress-bar/progress-bar.component';
import { AppSelectComponent } from '../../components/app-select/app-select.component';
import { CollapsiblePanelComponent } from '../../../../shared/components/collapsible-panel/collapsible-panel.component';
import { Router } from '@angular/router';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medication-list',
  standalone: true,
  imports: [
    MatIconModule, 
    CommonModule, 
    FormsModule, 
    MatIconModule,
    AppDatePickerComponent,
    AppInputComponent,
    ProgressBarComponent,
    AppSelectComponent,
    CollapsiblePanelComponent,
    AppAutocompleteSelectComponent,
    TranslateModule
  ],
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.css']
})
export class MedicationListComponent {
  @Input() patient: any;
  @Output() close = new EventEmitter<void>();
  @Output() testInteractions = new EventEmitter<void>();
  constructor(private router: Router) {}

  eventId: string = '394831-DDL-12';
  patientId: string = '131185-123A';
  showAddDrugModal = false;
  showApplyPrescriptionCenterModal = false;
  showRetrieveMedicationsModal = false;
  isCompare = false;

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
  lastModified_last6Months: boolean = false;
  lastModified_lastYear: boolean = false;
  lastModified_customInterval: boolean = false;
  lastModifiedDate: string = '';

  accordingToDG: string = '';
  dg: string = '';
  moreInformation: string = '';
  timeInterval: string = '';
  startDate: string = '';

  addMedicineTableData = [
    { checked: false, color: '#FF0000', medicine: 'Aspirin', table: '2.5mg', year: '1x1', route: 'PO', annosraja: 50, status: 'permant' },
    { checked: false, color: '#00FF00', medicine: 'Paracetamol', table: '100mg', year: '1x1', route: 'PO', annosraja: 30, status: 'Temporary' },
    { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 1, status: 'If necessary' },
    { checked: false, color: '#00FF00', medicine: 'Panadol', table: '1g', year: '1x3', route: 'PO', annosraja: 99, status: 'If necessary' }
  ];

  hoveredRowIndex: number | null = null;


  name: string = '';
  ssn: string = '';
  identificationMethod: string = '';
  identificationMethods: string[] = ['Personal identification Number', 'Driver\'s license', 'Passport'];
  additionalExplanation: string = '';

  chooseMedicine: string = '';
  table: string = '';
  years: string = '';
  route: string = '';
  status: string = '';

  medicineOptions: string[] = [
    'Aspirin',
    'Paracetamol',
    'Ibuprofen',
    'Amoxicillin',
    'Metformin'
  ];

  prescriptions = [
    {
      patientName: 'John Doe',
      drug: 'Aspirin',
      quantity: 30,
      quality: '500mg',
      numberOfPackages: 2,
      deadline: '2024-07-31',
      validityPeriod: '6 months',
      alert: 'Expiring soon',
      alertType: 1
    },
    {
      patientName: 'Jane Smith',
      drug: 'Paracetamol',
      quantity: 20,
      quality: '250mg',
      numberOfPackages: 1,
      deadline: '2024-08-15',
      validityPeriod: '1 year',
      alert: '',
      alertType: 0
    },
    {
      patientName: 'Alice Brown',
      drug: 'Ibuprofen',
      quantity: 15,
      quality: '200mg',
      numberOfPackages: 3,
      deadline: '2024-06-20',
      validityPeriod: '3 months',
      alert: 'Expired',
      alertType: 3
    }
  ];

  navigateToPatient() {
    if (this.patientId) {
      console.log('Navigating to patient:', this.patientId);
      this.router.navigate(['/patient-review', this.patientId]);
    }
  }

  closeMedicationList() {
    this.close.emit();
  }

  onTestInteractions() {
    this.testInteractions.emit();
  }
} 