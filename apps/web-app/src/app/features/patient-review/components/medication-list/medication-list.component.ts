import { Component, Input, Output, EventEmitter, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { ProgressBarComponent } from '../../../../shared/components/progress-bar/progress-bar.component';
import { TranslateModule } from '@ngx-translate/core';
import { AddMedicineModalComponent } from '../../components/modal/add-medicine/add-medicine-modal.component';
import { PrescriptionCenterModalComponent } from '../../components/modal/prescriptionCenter/prescription-center-modal.component';
import { RetrieveMedicationsModalComponent } from '../../components/modal/retrieve-medications/retrieve-medications-modal.component';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-medication-list',
  standalone: true,
  imports: [
    MatIconModule, 
    CommonModule, 
    FormsModule, 
    MatProgressSpinnerModule,
    AppDatePickerComponent,
    AppInputComponent,
    ProgressBarComponent,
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
  @Input() dontShowMedicationListWidth: string;

  screenWidth: number;

  constructor(
    private router: Router, 
    private route: ActivatedRoute,
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  eventId: string;
  patientId: string;
  showAddDrugModal: boolean = false;
  showApplyPrescriptionCenterModal: boolean = false;
  showRetrieveMedicationsModal: boolean = false;

  hoveredRowIndex: number | null = null;
  editingMedicineIndex: number | null = null;
  editingMedicine: any = null;
  saving = false;

  // Error state for required fields
  routeOfAdministrationError = false;
  diagnosisError = false;
  addAdditionalInformationError = false;
  selectTimeRangeError = false;
  startDateError = false;
  lastModifiedDateError = false;

  lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
  selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
  startDateErrorMessage = 'VALUE_IS_REQUIRED';

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;

    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId');
  }

  navigateToPatient() {
    if (this.patientId) {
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

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }

  private showSuccessMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
    const title = this.translationService['translate'].instant('SUCCESS');
    this.toastr.success(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  onSaveClick() {
    // Removed mandatory validation for routeOfAdministration, diagnosis, and addAdditionalInformation
    this.routeOfAdministrationError = false;
    this.diagnosisError = false;
    this.addAdditionalInformationError = false;

    if (!this.data.lastModifiedDate) {
      this.lastModifiedDateError = true;
      this.lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.lastModifiedDate)) {
      this.lastModifiedDateError = true;
      this.lastModifiedDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.lastModifiedDateError = false;
      this.lastModifiedDateErrorMessage = 'VALUE_IS_REQUIRED';
    }

    if (!this.data.startDate) {
      this.startDateError = true;
      this.startDateErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.startDate)) {
      this.startDateError = true;
      this.startDateErrorMessage = 'INVALID_INPUT';
    } else {
      this.startDateError = false;
      this.startDateErrorMessage = 'VALUE_IS_REQUIRED';
    }
    
    if (!this.data.selectTimeRange) {
      this.selectTimeRangeError = true;
      this.selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
    } else if (!this.isValidDate(this.data.selectTimeRange)) {
      this.selectTimeRangeError = true;
      this.selectTimeRangeErrorMessage = 'INVALID_INPUT';
    } else {
      this.selectTimeRangeError = false;
      this.selectTimeRangeErrorMessage = 'VALUE_IS_REQUIRED';
    }

    if (
      this.selectTimeRangeError ||
      this.startDateError ||
      this.lastModifiedDateError
    ) {
      return;
    }
    
    this.saving = true;
    // TODO: When API is ready, call save service here
    // For now, just show success after a delay to simulate API call
    setTimeout(() => {
      this.saving = false;
      this.showSuccessMessage();
    }, 500);
  }

  get gridColsClass(): string {
    if (this.screenWidth < 1200 && this.screenWidth > 550) {
      return 'grid-cols-3';
    } else if (this.screenWidth < 550) {
      return 'grid-cols-2'
    } else {
      return 'grid-cols-5';
    }
  }

  get medicationListWidth(): string {
    if(this.screenWidth < 1180 && this.screenWidth > 1045) {
      return 'calc(100vw - 490px)'
    } else if (this.screenWidth < 1045 && this.screenWidth > 1024) {
      return 'calc(100vw - 240px)'
    } else if (this.screenWidth < 1024 && this.screenWidth > 875) {
      return 'calc(100vw - 210px)'
    } else if (this.screenWidth < 875) {
      return '100%'
    } else {
      return '100%'
    }
  }
} 