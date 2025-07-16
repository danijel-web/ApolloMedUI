import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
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
import { AddMedicineModalComponent } from '../../components/modal/add-medicine/add-medicine-modal.component';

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
    TranslateModule,
    AddMedicineModalComponent
  ],
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.css']
})
export class MedicationListComponent {
  @Input() patient: any;
  @Output() close = new EventEmitter<void>();
  @Output() testInteractions = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;


  constructor(private router: Router) {}

  eventId: string = '394831-DDL-12';
  patientId: string = '131185-123A';
  showAddDrugModal: boolean = false;
  showApplyPrescriptionCenterModal: boolean = false;
  showRetrieveMedicationsModal: boolean = false;
  isCompare: boolean = false;

  hoveredRowIndex: number | null = null;
  editingMedicineIndex: number | null = null;
  editingMedicine: any = null;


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

  onFieldChange() {
    this.dataChange.emit(this.data);
  }

  onEditMedicine(row: any, index: number) {
    this.editingMedicineIndex = index;
    // Make a copy to avoid mutating the table directly before save
    this.editingMedicine = { ...row };
    this.showAddDrugModal = true;
  }

  onAddMedicine(medicineData: any) {
    if (this.data && Array.isArray(this.data.medicineTableData)) {
      if (this.editingMedicineIndex !== null) {
        // Update existing
        this.data.medicineTableData[this.editingMedicineIndex] = medicineData;
      } else {
        // Add new
        this.data.medicineTableData.push(medicineData);
      }
      this.dataChange.emit(this.data);
    }
    this.showAddDrugModal = false;
    this.editingMedicineIndex = null;
    this.editingMedicine = null;
  }

} 