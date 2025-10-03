import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
import { VisitNoteService } from '../../../../services/api/visit-note.service';
import { PatientService } from '../../../../services/api/patient.service';
import { AppointmentService } from '../../../../services/appointment/appointment.service';
import { 
  VisitNoteType, 
  ICDCode, 
  ProcedureCode, 
  CreateVisitNoteRequest 
} from '@shared/models/visit-note.model';
@Component({
  selector: 'app-create-visit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, MatSelectModule, MatFormFieldModule, TranslateModule],
  templateUrl: './create-visit-note.component.html',
  styleUrls: ['./create-visit-note.component.css']
})
export class CreateVisitNoteComponent implements OnInit {
  
  @Input() patient: any;
  @Input() patientId: string | null = null;
  @Input() appointmentId: string | null = null;
  @Input() practitionerId: string | null = null;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() openAddMedicineModal = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  screenWidth: number;

  // API data
  visitNoteTypes: VisitNoteType[] = [];
  icdCodes: ICDCode[] = [];
  procedureCodes: ProcedureCode[] = [];
  
  // Selected values
  selectedICDCodes: string[] = [];
  selectedProcedureCodes: string[] = [];
  selectedVisitNoteTypes: string[] = [];
  
  // Store selected values as text for better data integrity
  selectedICDCodesText: string = '';
  selectedProcedureCodesText: string = '';
  selectedVisitNoteTypesText: string = '';
  
  // Dropdown visibility states
  showICDDropdown = false;
  showProcedureDropdown = false;
  
  // Loading states
  loadingVisitNoteTypes = false;
  loadingICDCodes = false;
  loadingProcedureCodes = false;
  saving = false;
  loadingPatient = false;

  // Patient GUID
  patientGuid: string | null = null;
  patientName: string | null = null;
  
  // Practitioner info from appointment
  practitionerName: string | null = null;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService,
    private visitNoteService: VisitNoteService,
    private patientService: PatientService,
    private appointmentService: AppointmentService
  ) {}

  // For check icon toggling on action buttons
  takeSourceChecked: boolean = false;
  takeCertificateChecked: boolean = false;

  // Error state for required fields
  reasonForVisitError: boolean = false;
  medicalHistoryError: boolean = false;
  currentStatusError: boolean = false;
  planError: boolean = false;
  proceduresError: boolean = false;
  diagnosisError: boolean = false;


  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.loadInitialData();
    this.loadPatientGuid();
    this.loadAppointmentDetails();
    this.restoreExistingData();
  }

  private loadInitialData(): void {
    this.loadVisitNoteTypes();
    this.loadICDCodes();
    this.loadProcedureCodes();
  }

  private restoreExistingData(): void {
    // Restore visit note type from stored IDs
    if (this.data?.visitNoteTypeIds && Array.isArray(this.data.visitNoteTypeIds)) {
      this.selectedVisitNoteTypes = [...this.data.visitNoteTypeIds];
    }
    
    // Restore ICD codes from stored IDs
    if (this.data?.icdCodeIds && Array.isArray(this.data.icdCodeIds)) {
      this.selectedICDCodes = [...this.data.icdCodeIds];
    }
    
    // Restore procedure codes from stored IDs
    if (this.data?.procedureCodeIds && Array.isArray(this.data.procedureCodeIds)) {
      this.selectedProcedureCodes = [...this.data.procedureCodeIds];
    }
  }

  private loadPatientGuid(): void {
    if (!this.patientId) {
      console.warn('No patientId available to load patient GUID');
      return;
    }

    this.loadingPatient = true;
    this.patientService.getPatientByPatientId(this.patientId).subscribe({
      next: (response) => {
        console.log('Patient data loaded:', response);
        this.patientGuid = response.data?.id || response.data?.Id;
        this.patientName = response.data?.fullName || response.data?.FullName;
        this.loadingPatient = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.loadingPatient = false;
        this.toastr.error('Failed to load patient data');
      }
    });
  }

  private loadAppointmentDetails(): void {
    if (!this.appointmentId) {
      console.warn('No appointmentId available to load appointment details');
      return;
    }

    this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
      next: (response) => {
        console.log('Appointment data loaded:', response);
        this.practitionerId = response.data?.practitionerId || response.data?.PractitionerId;
        this.practitionerName = response.data?.practitionerName || response.data?.PractitionerName;
      },
      error: (error) => {
        console.error('Error loading appointment data:', error);
        this.toastr.error('Failed to load appointment data');
      }
    });
  }

  private convertDiagnosis(): void {
    // Check if data and selectedICDCodesText exist
    if (!this.data?.selectedICDCodesText || typeof this.data.selectedICDCodesText !== 'string') {
      return;
    }
    
    // selectedICDCodesText is a string, split into array
    let selectedTexts: string[] = this.data.selectedICDCodesText.split(',').map(t => t.trim()).filter(t => t.length > 0);

    this.selectedICDCodes = selectedTexts
      .map(text => {
        const found = this.icdCodes.find(icd => icd.description == text);
        console.log('Diagnosis text:', text, 'Found ICD:', found);
        return found ? found.icdCodeId : null;
      })
      .filter(id => id !== null && id !== undefined); // Filter out null values
  }

  private convertProcedures(): void {
    // Check if data and selectedProcedureCodesText exist
    if (!this.data?.selectedProcedureCodesText || typeof this.data.selectedProcedureCodesText !== 'string') {
      return;
    }
    
    let selectedTexts: string[] = this.data.selectedProcedureCodesText.split(',').map(t => t.trim()).filter(t => t.length > 0);
    this.selectedProcedureCodes = selectedTexts
      .map(text => {
        const found = this.procedureCodes.find(proc => proc.description == text);
        return found ? found.procedureCodeId : null;
      })
      .filter(id => id !== null && id !== undefined); // Filter out null values
  }

  private loadVisitNoteTypes(): void {
    this.loadingVisitNoteTypes = true;
    this.visitNoteService.getVisitNoteTypes().subscribe({
      next: (types) => {
        console.log('Visit note types loaded:', types);
        this.visitNoteTypes = types;
        this.loadingVisitNoteTypes = false;
      },
      error: (error) => {
        console.error('Error loading visit note types:', error);
        this.loadingVisitNoteTypes = false;
        this.toastr.error(`Failed to load visit note types: ${error.message || error.statusText}`);
      }
    });
  }

  private loadICDCodes(): void {
    this.loadingICDCodes = true;
    this.visitNoteService.getICDCodes().subscribe({
      next: (codes) => {
        console.log('ICD codes loaded:', codes);
        this.icdCodes = codes;
        this.loadingICDCodes = false;
        if (this.icdCodes && this.icdCodes.length > 0) {
          this.convertDiagnosis();
        }
      },
      error: (error) => {
        console.error('Error loading ICD codes:', error);
        this.loadingICDCodes = false;
        this.toastr.error(`Failed to load ICD codes: ${error.message || error.statusText}`);
      }
    });
  }

  private loadProcedureCodes(): void {
    this.loadingProcedureCodes = true;
    this.visitNoteService.getProcedureCodes().subscribe({
      next: (codes) => {
        console.log('Procedure codes loaded:', codes);
        this.procedureCodes = codes;
        this.loadingProcedureCodes = false;
        if (this.procedureCodes && this.procedureCodes.length > 0) {
          this.convertProcedures();
        }
      },
      error: (error) => {
        console.error('Error loading procedure codes:', error);
        this.loadingProcedureCodes = false;
        this.toastr.error(`Failed to load procedure codes: ${error.message || error.statusText}`);
      }
    });
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  toggleTakeSource() {
    this.takeSourceChecked = !this.takeSourceChecked;
  }

  toggleTakeCertificate() {
    this.takeCertificateChecked = !this.takeCertificateChecked;
  }

  // Add medicine modal event
  onAddMedicineClick() {
    this.openAddMedicineModal.emit();
  }

  // When any field changes, emit the new data:
  onFieldChange() {
    // Clear validation errors when fields have content
    if (this.data.reasonForVisit && this.data.reasonForVisit.trim() !== '') {
      this.reasonForVisitError = false;
    }
    if (this.data.medicalHistory && this.data.medicalHistory.trim() !== '') {
      this.medicalHistoryError = false;
    }
    if (this.data.currentStatus && this.data.currentStatus.trim() !== '') {
      this.currentStatusError = false;
    }
    if (this.data.plan && this.data.plan.trim() !== '') {
      this.planError = false;
    }
    
    // Store the selected IDs in the data object for persistence
    this.data.visitNoteTypeIds = this.selectedVisitNoteTypes;
    this.data.icdCodeIds = this.selectedICDCodes;
    this.data.procedureCodeIds = this.selectedProcedureCodes;
    
    this.dataChange.emit({ ...this.data });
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

  private showWarningMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_AS_DRAFT!');
    const title = this.translationService['translate'].instant('WARNING');
    this.toastr.warning(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  onSaveClick() {
    this.reasonForVisitError = !this.data.reasonForVisit || this.data.reasonForVisit.trim() === '';
    this.medicalHistoryError = !this.data.medicalHistory || this.data.medicalHistory.trim() === '';
    this.currentStatusError = !this.data.currentStatus || this.data.currentStatus.trim() === '';
    this.planError = !this.data.plan || this.data.plan.trim() === '';
    
    // Fix validation for ICD codes and procedure codes - check if arrays have values
    this.diagnosisError = this.selectedICDCodes.length === 0;
    this.proceduresError = this.selectedProcedureCodes.length === 0;
    
    // Prevent save if any error
    if (this.reasonForVisitError || this.medicalHistoryError || this.currentStatusError || this.planError || this.proceduresError || this.diagnosisError) {
      console.log('Validation failed, preventing save');
      return;
    }

    this.saveVisitNote();
  }

  private saveVisitNote(): void {
    // Check if patient GUID is loaded
    if (!this.patientGuid && this.loadingPatient) {
      this.toastr.warning('Please wait while patient data is loading...');
      return;
    }

    this.saving = true;
    
    const visitNoteRequest: CreateVisitNoteRequest = {
      patientId: this.patientGuid || this.patientId || this.patient?.id || this.patient?.patientId,
      appointmentId: this.appointmentId || this.patient?.appointmentId,
      practitionerId: this.practitionerId || this.patient?.practitionerId || 'FC7D1FB4-671A-4517-B0CF-5EF15FAAE595', // Default practitioner ID
      patientName: this.patientName || this.patient?.fullName || this.patient?.FullName,
      reasonForVisit: this.data.reasonForVisit,
      medicalHistory: this.data.medicalHistory,
      currentStatus: this.data.currentStatus,
      plan: this.data.plan,
      diagnosis: this.selectedICDCodesText, // Store as text
      procedures: this.selectedProcedureCodesText, // Store as text
      visitNoteType: this.selectedVisitNoteTypesText, // Store as text
      visitNoteTypeIds: this.selectedVisitNoteTypes,
      icdCodeIds: this.selectedICDCodes,
      procedureCodeIds: this.selectedProcedureCodes
    };

    // Debug: Log the request being sent
    console.log('Visit note request being sent:', visitNoteRequest);

    // Validate required fields
    if (!visitNoteRequest.patientId) {
      this.toastr.error('Patient GUID is required. Please ensure patient data is loaded.');
      this.saving = false;
      return;
    }

    if (!visitNoteRequest.practitionerId) {
      this.toastr.error('Practitioner ID is required. Please ensure appointment data is loaded.');
      this.saving = false;
      return;
    }

    if (!visitNoteRequest.patientName) {
      this.toastr.error('Patient name is required. Please ensure patient data is loaded.');
      this.saving = false;
      return;
    }

    // Additional validation for required text fields
    if (!visitNoteRequest.reasonForVisit || visitNoteRequest.reasonForVisit.trim() === '') {
      this.toastr.error('Reason for visit is required.');
      this.saving = false;
      return;
    }

    if (!visitNoteRequest.medicalHistory || visitNoteRequest.medicalHistory.trim() === '') {
      this.toastr.error('Medical history is required.');
      this.saving = false;
      return;
    }

    if (!visitNoteRequest.currentStatus || visitNoteRequest.currentStatus.trim() === '') {
      this.toastr.error('Current status is required.');
      this.saving = false;
      return;
    }

    if (!visitNoteRequest.plan || visitNoteRequest.plan.trim() === '') {
      this.toastr.error('Plan is required.');
      this.saving = false;
      return;
    }

    this.visitNoteService.createVisitNote(visitNoteRequest).subscribe({
      next: (response) => {
        this.saving = false;
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        this.saving = false;
        console.error('Error saving visit note:', error);
        this.toastr.error('Failed to save visit note');
      }
    });
  }

  // Visit note type selection methods
  onVisitNoteTypeChangeEvent(event: Event, typeId: string): void {
    const target = event.target as HTMLInputElement;
    const checked = target.checked;
    this.onVisitNoteTypeChange(typeId, checked);
  }

  onVisitNoteTypeChange(typeId: string, checked: boolean): void {
    if (checked) {
      if (!this.selectedVisitNoteTypes.includes(typeId)) {
        this.selectedVisitNoteTypes.push(typeId);
      }
    } else {
      this.selectedVisitNoteTypes = this.selectedVisitNoteTypes.filter(id => id !== typeId);
    }
    
    // Update the text representation
    this.selectedVisitNoteTypesText = this.selectedVisitNoteTypes
      .map(id => this.visitNoteTypes.find(type => type.visitNoteTypeId === id)?.name)
      .filter(name => name)
      .join(', ');
    
    this.onFieldChange();
  }

  isVisitNoteTypeSelected(typeId: string): boolean {
    return this.selectedVisitNoteTypes.includes(typeId);
  }

  // ICD Code selection methods
  onICDCodeChange(selectedCodes: string[]): void {
    this.selectedICDCodes = selectedCodes;
    
    // Update the text representation
    this.selectedICDCodesText = this.selectedICDCodes
      .map(id => this.icdCodes.find(icd => icd.icdCodeId === id)?.description)
      .filter(desc => desc)
      .join(', ');
    
    // Clear error when codes are selected
    if (this.selectedICDCodes.length > 0) {
      this.diagnosisError = false;
    }
    this.onFieldChange();
  }

  // Procedure Code selection methods
  onProcedureCodeChange(selectedCodes: string[]): void {
    this.selectedProcedureCodes = selectedCodes;
    
    // Update the text representation
    this.selectedProcedureCodesText = this.selectedProcedureCodes
      .map(id => this.procedureCodes.find(proc => proc.procedureCodeId === id)?.description)
      .filter(desc => desc)
      .join(', ');
    
    // Clear error when codes are selected
    if (this.selectedProcedureCodes.length > 0) {
      this.proceduresError = false;
    }
    this.onFieldChange();
  }

  // Custom dropdown methods for ICD codes
  toggleICDDropdown(): void {
    if (!this.loadingICDCodes) {
      this.showICDDropdown = !this.showICDDropdown;
      this.showProcedureDropdown = false; // Close other dropdown
    }
  }

  selectICDCode(codeId: string): void {
    if (!this.selectedICDCodes.includes(codeId)) {
      this.selectedICDCodes.push(codeId);
      this.onICDCodeChange(this.selectedICDCodes);
    }
  }

  removeICDCode(codeId: string, event: Event): void {
    event.stopPropagation();
    this.selectedICDCodes = this.selectedICDCodes.filter(id => id !== codeId);
    this.onICDCodeChange(this.selectedICDCodes);
  }

  getICDCodeDescription(codeId: string): string {
    const code = this.icdCodes.find(icd => icd.icdCodeId === codeId);
    return code ? `${code.code} - ${code.description}` : codeId;
  }

  // Custom dropdown methods for procedure codes
  toggleProcedureDropdown(): void {
    if (!this.loadingProcedureCodes) {
      this.showProcedureDropdown = !this.showProcedureDropdown;
      this.showICDDropdown = false; // Close other dropdown
    }
  }

  selectProcedureCode(codeId: string): void {
    if (!this.selectedProcedureCodes.includes(codeId)) {
      this.selectedProcedureCodes.push(codeId);
      this.onProcedureCodeChange(this.selectedProcedureCodes);
    }
  }

  removeProcedureCode(codeId: string, event: Event): void {
    event.stopPropagation();
    this.selectedProcedureCodes = this.selectedProcedureCodes.filter(id => id !== codeId);
    this.onProcedureCodeChange(this.selectedProcedureCodes);
  }

  getProcedureCodeDescription(codeId: string): string {
    const code = this.procedureCodes.find(proc => proc.procedureCodeId === codeId);
    return code ? `${code.code} - ${code.description}` : codeId;
  }

  // Close dropdowns when clicking outside
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.custom-dropdown-container')) {
      this.showICDDropdown = false;
      this.showProcedureDropdown = false;
    }
  }
} 