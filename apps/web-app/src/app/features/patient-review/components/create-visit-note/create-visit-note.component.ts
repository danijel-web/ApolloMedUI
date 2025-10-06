import { Component, Input, Output, EventEmitter, HostListener, OnInit, OnChanges, SimpleChanges } from '@angular/core';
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
export class CreateVisitNoteComponent implements OnInit, OnChanges {
  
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
  }

  ngOnChanges(changes: SimpleChanges): void {
    // When data input changes, re-run conversions if codes are already loaded
    if (changes['data'] && !changes['data'].firstChange) {
      console.log('Data changed, re-running conversions', changes['data'].currentValue);
      
      const previousData = changes['data'].previousValue;
      const currentData = changes['data'].currentValue;
      
      // Only re-run conversions if the text values have actually changed
      // This prevents clearing manual selections when other fields change
      
      if (this.visitNoteTypes.length > 0) {
        // Check if visit note type flags changed
        const visitNoteTypesChanged = 
          previousData?.visitNote !== currentData?.visitNote ||
          previousData?.nursingCall !== currentData?.nursingCall ||
          previousData?.interimAssessment !== currentData?.interimAssessment ||
          previousData?.consultationRequest !== currentData?.consultationRequest ||
          previousData?.finalStatement !== currentData?.finalStatement ||
          previousData?.consultationResponse !== currentData?.consultationResponse ||
          previousData?.remoteConsulation !== currentData?.remoteConsulation;
        
        if (visitNoteTypesChanged) {
          console.log('Visit note type flags changed, re-converting');
          this.convertVisitNoteType();
        }
      }
      
      if (this.icdCodes.length > 0) {
        // Only convert if the ICD text actually changed
        if (previousData?.selectedICDCodesText !== currentData?.selectedICDCodesText) {
          console.log('ICD codes text changed, re-converting');
          this.convertDiagnosis();
        }
      }
      
      if (this.procedureCodes.length > 0) {
        // Only convert if the procedure text actually changed
        if (previousData?.selectedProcedureCodesText !== currentData?.selectedProcedureCodesText) {
          console.log('Procedure codes text changed, re-converting');
          this.convertProcedures();
        }
      }
    }
  }

  private loadInitialData(): void {
    this.loadVisitNoteTypes();
    this.loadICDCodes();
    this.loadProcedureCodes();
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

  private convertVisitNoteType(): void {
    // Clear existing selections
    this.selectedVisitNoteTypes = [];
    
    // Check if we have visit note type data
    if (!this.data?.visitNote && !this.data?.nursingCall && !this.data?.interimAssessment && 
        !this.data?.consultationRequest && !this.data?.finalStatement && 
        !this.data?.consultationResponse && !this.data?.remoteConsulation) {
      console.log('No visit note type flags set, skipping conversion');
      return;
    }

    console.log('Converting visit note types from flags:', this.data);

    // Map the boolean flags to visit note type names
    const typeMap: { [key: string]: boolean } = {
      'Visit note': this.data.visitNote,
      'Nursing call': this.data.nursingCall,
      'Interim assessment': this.data.interimAssessment,
      'Consultation request': this.data.consultationRequest,
      'Final statement': this.data.finalStatement,
      'Consultation response': this.data.consultationResponse,
      'Remote consultation': this.data.remoteConsulation
    };

    // Find which types are true and convert to IDs
    Object.keys(typeMap).forEach(typeName => {
      if (typeMap[typeName] && this.visitNoteTypes.length > 0) {
        const found = this.visitNoteTypes.find(type => 
          type.name.toLowerCase() === typeName.toLowerCase()
        );
        if (found) {
          this.selectedVisitNoteTypes.push(found.visitNoteTypeId);
          console.log(`Matched visit note type: ${typeName} -> ${found.visitNoteTypeId}`);
        }
      }
    });

    // Update text representation
    this.selectedVisitNoteTypesText = this.selectedVisitNoteTypes
      .map(id => this.visitNoteTypes.find(type => type.visitNoteTypeId === id)?.name)
      .filter(name => name)
      .join(', ');
    
    console.log('Converted visit note types:', this.selectedVisitNoteTypes, 'Text:', this.selectedVisitNoteTypesText);
  }

  private convertDiagnosis(): void {
    // Check if we have ICD code text
    if (!this.data?.selectedICDCodesText || this.data.selectedICDCodesText.trim() === '') {
      console.log('No ICD code text to convert');
      // Clear selections only if there's no text
      this.selectedICDCodes = [];
      this.selectedICDCodesText = '';
      return;
    }

    console.log('Converting diagnosis from text:', this.data.selectedICDCodesText);
    
    // Clear existing selections before converting
    this.selectedICDCodes = [];
    this.selectedICDCodesText = '';

    // selectedICDCodesText is a string, split into array
    let selectedTexts: string[] = this.data.selectedICDCodesText.split(',').map(t => t.trim()).filter(t => t.length > 0);

    this.selectedICDCodes = selectedTexts
      .map(text => {
        // Try to match by description or by "code - description" format
        const found = this.icdCodes.find(icd => 
          icd.description === text || 
          `${icd.code} - ${icd.description}` === text ||
          text.includes(icd.description) ||
          icd.description.includes(text)
        );
        if (found) {
          console.log(`Matched ICD code: "${text}" -> ${found.code} (${found.icdCodeId})`);
        } else {
          console.warn(`Could not match ICD code: "${text}"`);
        }
        return found ? found.icdCodeId : null;
      })
      .filter(id => id !== null && id !== undefined) as string[]; // Filter out null values

    // Update text representation
    this.selectedICDCodesText = this.selectedICDCodes
      .map(id => this.icdCodes.find(icd => icd.icdCodeId === id)?.description)
      .filter(desc => desc)
      .join(', ');

    console.log('Converted ICD codes:', this.selectedICDCodes, 'Text:', this.selectedICDCodesText);
  }

  private convertProcedures(): void {
    // Check if we have procedure code text
    if (!this.data?.selectedProcedureCodesText || this.data.selectedProcedureCodesText.trim() === '') {
      console.log('No procedure code text to convert');
      // Clear selections only if there's no text
      this.selectedProcedureCodes = [];
      this.selectedProcedureCodesText = '';
      return;
    }

    console.log('Converting procedures from text:', this.data.selectedProcedureCodesText);
    
    // Clear existing selections before converting
    this.selectedProcedureCodes = [];
    this.selectedProcedureCodesText = '';

    let selectedTexts: string[] = this.data.selectedProcedureCodesText.split(',').map(t => t.trim()).filter(t => t.length > 0);
    this.selectedProcedureCodes = selectedTexts
      .map(text => {
        // Try to match by description or by "code - description" format
        const found = this.procedureCodes.find(proc => 
          proc.description === text ||
          `${proc.code} - ${proc.description}` === text ||
          text.includes(proc.description) ||
          proc.description.includes(text)
        );
        if (found) {
          console.log(`Matched procedure code: "${text}" -> ${found.code} (${found.procedureCodeId})`);
        } else {
          console.warn(`Could not match procedure code: "${text}"`);
        }
        return found ? found.procedureCodeId : null;
      })
      .filter(id => id !== null && id !== undefined) as string[]; // Filter out null values

    // Update text representation
    this.selectedProcedureCodesText = this.selectedProcedureCodes
      .map(id => this.procedureCodes.find(proc => proc.procedureCodeId === id)?.description)
      .filter(desc => desc)
      .join(', ');

    console.log('Converted procedure codes:', this.selectedProcedureCodes, 'Text:', this.selectedProcedureCodesText);
  }

  private loadVisitNoteTypes(): void {
    this.loadingVisitNoteTypes = true;
    this.visitNoteService.getVisitNoteTypes().subscribe({
      next: (types) => {
        console.log('Visit note types loaded:', types);
        this.visitNoteTypes = types;
        this.loadingVisitNoteTypes = false;
        // Convert visit note type flags to IDs after types are loaded
        if (this.visitNoteTypes && this.visitNoteTypes.length > 0) {
          this.convertVisitNoteType();
        }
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
        console.log('Sample procedure code structure:', codes[0]);
        this.procedureCodes = codes;
        this.loadingProcedureCodes = false;
        if (this.procedureCodes && this.procedureCodes.length > 0) {
          console.log('Total procedure codes loaded:', this.procedureCodes.length);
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
      id: this.data.id || undefined, // Include ID if it exists (for updates)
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

    // Check if this is an update or create operation
    const isUpdate = !!this.data.id;
    const serviceCall = isUpdate 
      ? this.visitNoteService.updateVisitNote(this.data.id, visitNoteRequest)
      : this.visitNoteService.createVisitNote(visitNoteRequest);

    console.log(`${isUpdate ? 'Updating' : 'Creating'} visit note`, visitNoteRequest);

    serviceCall.subscribe({
      next: (response) => {
        this.saving = false;
        const message = isUpdate 
          ? this.translationService['translate'].instant('VISIT_NOTE_UPDATED_SUCCESSFULLY') 
          : this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
        const title = this.translationService['translate'].instant('SUCCESS');
        this.toastr.success(message, title, {
          timeOut: 3000,
          positionClass: 'toast-top-right',
          progressBar: true,
          closeButton: true
        });
        this.closeSidebar.emit();
      },
      error: (error) => {
        this.saving = false;
        console.error('Error saving visit note:', error);
        const errorMessage = isUpdate ? 'Failed to update visit note' : 'Failed to save visit note';
        this.toastr.error(errorMessage);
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
    
    // Update flags in data object based on selected types
    if (this.data) {
      // Reset all flags
      this.data.visitNote = false;
      this.data.nursingCall = false;
      this.data.interimAssessment = false;
      this.data.consultationRequest = false;
      this.data.finalStatement = false;
      this.data.consultationResponse = false;
      this.data.remoteConsulation = false;
      
      // Set flags for selected types
      this.selectedVisitNoteTypes.forEach(id => {
        const type = this.visitNoteTypes.find(t => t.visitNoteTypeId === id);
        if (type) {
          const typeName = type.name.toLowerCase();
          if (typeName.includes('visit note')) this.data.visitNote = true;
          if (typeName.includes('nursing call')) this.data.nursingCall = true;
          if (typeName.includes('interim assessment')) this.data.interimAssessment = true;
          if (typeName.includes('consultation request')) this.data.consultationRequest = true;
          if (typeName.includes('final statement')) this.data.finalStatement = true;
          if (typeName.includes('consultation response')) this.data.consultationResponse = true;
          if (typeName.includes('remote consultation')) this.data.remoteConsulation = true;
        }
      });
    }
    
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
    
    // Update the data object so it persists through ngOnChanges
    if (this.data) {
      this.data.selectedICDCodesText = this.selectedICDCodesText;
    }
    
    // Clear error when codes are selected
    if (this.selectedICDCodes.length > 0) {
      this.diagnosisError = false;
    }
    this.onFieldChange();
  }

  // Procedure Code selection methods
  onProcedureCodeChange(selectedCodes: string[]): void {
    console.log('onProcedureCodeChange called with:', selectedCodes);
    console.log('Available procedure codes:', this.procedureCodes);
    
    this.selectedProcedureCodes = selectedCodes;
    
    // Update the text representation
    this.selectedProcedureCodesText = this.selectedProcedureCodes
      .map(id => {
        const found = this.procedureCodes.find(proc => proc.procedureCodeId === id);
        console.log(`Looking for ID: ${id}, found:`, found);
        return found?.description;
      })
      .filter(desc => desc)
      .join(', ');
    
    console.log('Updated text:', this.selectedProcedureCodesText);
    
    // Update the data object so it persists through ngOnChanges
    if (this.data) {
      this.data.selectedProcedureCodesText = this.selectedProcedureCodesText;
      console.log('Updated data.selectedProcedureCodesText:', this.data.selectedProcedureCodesText);
    }
    
    // Clear error when codes are selected
    if (this.selectedProcedureCodes.length > 0) {
      this.proceduresError = false;
    }
    this.onFieldChange();
  }

  // Custom dropdown methods for ICD codes
  toggleICDDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (!this.loadingICDCodes) {
      this.showICDDropdown = !this.showICDDropdown;
      this.showProcedureDropdown = false; // Close other dropdown
    }
  }

  selectICDCode(codeId: string, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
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
  toggleProcedureDropdown(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (!this.loadingProcedureCodes) {
      this.showProcedureDropdown = !this.showProcedureDropdown;
      this.showICDDropdown = false; // Close other dropdown
    }
  }

  selectProcedureCode(codeId: string, event?: Event): void {
    console.log('selectProcedureCode called with codeId:', codeId);
    console.log('Current selectedProcedureCodes:', this.selectedProcedureCodes);
    
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }
    
    if (!this.selectedProcedureCodes.includes(codeId)) {
      console.log('Adding code to selection');
      this.selectedProcedureCodes.push(codeId);
      this.onProcedureCodeChange(this.selectedProcedureCodes);
      console.log('After selection:', this.selectedProcedureCodes);
    } else {
      console.log('Code already selected, skipping');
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