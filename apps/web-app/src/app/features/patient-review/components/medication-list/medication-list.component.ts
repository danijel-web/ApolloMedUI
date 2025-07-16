import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { ProgressBarComponent } from '../../../../shared/components/progress-bar/progress-bar.component';
import { AppSelectComponent } from '../../components/app-select/app-select.component';
import { CollapsiblePanelComponent } from '../../../../shared/components/collapsible-panel/collapsible-panel.component';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { AddMedicineModalComponent } from '../../components/modal/add-medicine/add-medicine-modal.component';
import { PrescriptionCenterModalComponent } from '../../components/modal/prescriptionCenter/prescription-center-modal.component';
import { RetrieveMedicationsModalComponent } from '../../components/modal/retrieve-medications/retrieve-medications-modal.component';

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
    AddMedicineModalComponent,
    PrescriptionCenterModalComponent,
    RetrieveMedicationsModalComponent
  ],
  templateUrl: './medication-list.component.html',
  styleUrls: ['./medication-list.component.css']
})
export class MedicationListComponent implements OnInit {
  @Input() patient: any;
  @Output() close = new EventEmitter<void>();
  @Output() testInteractions = new EventEmitter<void>();
  @Output() dataChange = new EventEmitter<any>();
  @Input() data: any;

  constructor(private router: Router, private route: ActivatedRoute) {}

  eventId: string;
  patientId: string;
  showAddDrugModal: boolean = false;
  showApplyPrescriptionCenterModal: boolean = false;
  showRetrieveMedicationsModal: boolean = false;

  hoveredRowIndex: number | null = null;
  editingMedicineIndex: number | null = null;
  editingMedicine: any = null;

  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId');
  }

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