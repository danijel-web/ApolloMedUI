import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService, PatientDto } from '../../services/patient/patient.service';
import { PractitionerService, PractitionerDto } from '../../services/practitioner/practitioner.service';
import { AppointmentService, CreateAppointmentDto } from '../../services/appointment/appointment.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';
import { AppDateTimePickerComponent } from '../../shared/components/app-date-time-picker/app-date-time-picker.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppSelectComponent } from '../patient-review/components/app-select/app-select.component';
import { AppDatePickerComponent } from '../../shared/components/app-date-picker/app-date-picker.component';
import { AppTimePickerComponent } from '../../shared/components/app-time-picker/app-time-picker.component';
import { TranslationService } from '@shared/services/translation.service';
import { HomeService } from '../../services/api/home.service';
import { ConflictDialogComponent } from './conflict-dialog.component';

@Component({
    selector: 'app-patient-create-appointment',
    standalone: true,
    imports: [
        SharedUiModule,
        CommonModule,
        ReactiveFormsModule,
        FormsModule,
        MatRadioModule,
        MatProgressSpinnerModule,
        MatDialogModule,
        AppInputComponent,
        AppDateTimePickerComponent,
        TranslateModule,
        AppSelectComponent,
        AppDatePickerComponent,
        AppTimePickerComponent

    ],
    templateUrl: './patient-create-appointment.component.html',
    styleUrls: ['./patient-create-appointment.component.css']
})
export class PatientCreateAppointmentComponent implements OnInit {
    patientId: string;
    isPatientIdSet: boolean = false;
    patientInfo: PatientDto | null = null;
    practitionerInfo: PractitionerDto | null = null;
    isLoading = false;
    error: string | null = null;
    loading: boolean = false;

    // Form related properties
    visitForm: FormGroup;
    namePattern = /^[a-zA-Z\s]{2,50}$/;
    patientIdPattern = /^\d{6}-\d{3}[A-Z]$/;

    // Form control values
    fullNameValue = '';
    birthDateValue = '';
    patientIdValue = '';
    eventTypeValue = '';
    visitReasonValue = '';
    practitionerValue = '';
    visitDateValue = this.roundToNextHalfHour(new Date().toISOString());
    noteValue = '';
    visitDate: string = '';
    visitTime: string = '';

    // Input states
    isEventTypeDisabled = false;
    isVisitReasonDisabled = false;
    isVisitDateDisabled = false;
    isNoteDisabled = false;

    // Previously booked appointments
    previousAppointments: string[] = [];
    selectedAppointment: string | null = null;
    appointmentData: any[] = [];

    // Event type options
    eventTypeOptions: string[] = ['Remote consultation', 'Begin appointment'];

    // Validation states
    isFullNameValid = false;
    isBirthDateValid = false;
    isPatientIdValid = false;
    isEventTypeValid = false;
    isVisitReasonValid = false;
    isVisitDateValid = true;

    // Conflict checking
    isCheckingConflict = false;
    hasConflict = false;

    // Status mapping
    private readonly STATUS_MAP = {
        'Draft': 0,
        'Completed': 1,
        'Approved': 2
    };

    // Error messages
    fullNameError = '';
    birthDateError = '';
    patientIdError = '';
    eventTypeError = '';
    visitReasonError = '';
    visitDateError = '';

    showError = {
        birthDate: false,
        patientId: false,
        eventType: false,
        visitReason: false,
        visitDate: false,
        fullName: false
    };

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private patientService: PatientService,
        private practitionerService: PractitionerService,
        private appointmentService: AppointmentService,
        private fb: FormBuilder,
        private toastr: ToastrService,
        private translationService: TranslationService,
        private homeService: HomeService,
        private dialog: MatDialog
    ) {
        this.patientId = this.route.snapshot.paramMap.get('patientId') || '';
        if (this.patientId) {
            this.isPatientIdSet = true;
        }
        console.log(this.patientId);
        this.visitForm = this.fb.group({
            status: ['Draft', Validators.required]
        });
    }

    ngOnInit() {
        this.loadData();
        // Initialize visitDate and visitTime from visitDateValue
        this.splitVisitDateTime(this.visitDateValue);
    }

    private formatDate(dateString: string): string {
        try {
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        } catch (error) {
            console.error('Error formatting date:', error);
            return '';
        }
    }

    private loadData() {
        try {
            this.loadDoctorData();
        } catch (error) {
            console.log(error);
        }
        if (!this.patientId) {
            this.error = 'No patient ID provided';
            this.isLoading = false;
            return;
        }

        // Load patient data
        this.patientService.getPatientBrief(this.patientId).subscribe({
            next: (data) => {
                console.log("patient info:", data);
                this.patientInfo = data;
                this.birthDateValue = this.formatDate(data.birthday);
                this.fullNameValue = data.fullName;
                this.patientIdValue = data.patientId;
                this.loadDoctorData();
                this.loadPreviousAppointments();
            },
            error: (err) => {
                this.error = 'Failed to load patient information';
                this.isLoading = false;
                console.error('Error loading patient data:', err);
            }
        });
    }

    private loadDoctorData() {
        this.isLoading = true;
        this.error = '';
        
        this.homeService.getCurrentUserPractitioner().subscribe({
            next: (data) => {
                console.log('Practitioner data:', data);
                this.practitionerInfo = data;
                this.practitionerValue = data.fullName;
                this.isLoading = false;
            },
            error: (err) => {
                this.error = 'Failed to load practitioner information';
                this.isLoading = false;
                console.error('Error loading practitioner data:', err);
            }
        });
    }

    private loadDoctorDataAndCheckConflict() {
        console.log('Loading doctor data and checking conflict...');
        this.isLoading = true;
        this.error = '';
        
        this.homeService.getCurrentUserPractitioner().subscribe({
            next: (data) => {
                console.log('Practitioner data loaded:', data);
                this.practitionerInfo = data;
                this.practitionerValue = data.fullName;
                this.isLoading = false;
                
                console.log('Practitioner info set, checking if visit date is valid:', this.isVisitDateValid);
                console.log('Visit date value:', this.visitDateValue);
                
                // Now that practitioner info is loaded, check for conflicts
                if (this.isVisitDateValid) {
                    console.log('Calling conflict check after loading practitioner data');
                    this.checkAppointmentConflict();
                } else {
                    console.log('Visit date not valid, skipping conflict check');
                }
            },
            error: (err) => {
                this.error = 'Failed to load practitioner information';
                this.isLoading = false;
                console.error('Error loading practitioner data:', err);
            }
        });
    }

    private loadPreviousAppointments() {
        console.log("id:", this.patientId);
        console.log("loading...");

        // Dummy data that will come from backend later
        this.appointmentData = [
            {
                id: '394831-DDL-12',
                eventType: 'Checkup',
                reason: 'Regular health check',
                status: 1, // Completed
                doctorId: '7cd4b367-3baa-41d0-641c-08dd9dc5050b',
                dateTime: '2024-03-15T10:00:00',
                note: 'Patient reported feeling well'
            },
            {
                id: '394832-DDL-13',
                eventType: 'Consultation',
                reason: 'Follow-up visit',
                status: 0, // Draft
                doctorId: '7cd4b367-3baa-41d0-641c-08dd9dc5050b',
                dateTime: '2024-03-20T14:30:00',
                note: 'Review test results'
            },
            {
                id: '394833-DDL-14',
                eventType: 'Emergency',
                reason: 'Acute symptoms',
                status: 2, // Approved
                doctorId: '7cd4b367-3baa-41d0-641c-08dd9dc5050b',
                dateTime: '2024-03-25T09:15:00',
                note: 'Urgent care required'
            }
        ];

        // Create array of IDs for select box
        this.previousAppointments = this.appointmentData.map(appointment => appointment.id);
        this.previousAppointments.unshift("Create new");
        this.selectedAppointment = "Create new"; // Set default selection
    }

    onAppointmentSelect(value: string) {
        this.selectedAppointment = value;
        console.log(this.selectedAppointment);

        if (value !== "Create new") {
            // Find the selected appointment data
            const selectedAppointmentData = this.appointmentData.find(app => app.id === value);
            if (selectedAppointmentData) {
                // Populate form with selected appointment data
                this.eventTypeValue = selectedAppointmentData.eventType;
                this.visitReasonValue = selectedAppointmentData.reason;
                console.log(selectedAppointmentData.dateTime);
                this.visitDateValue = selectedAppointmentData.dateTime;
                this.splitVisitDateTime(this.visitDateValue);
                this.noteValue = selectedAppointmentData.note;
                this.visitForm.patchValue({
                    status: Object.keys(this.STATUS_MAP).find(key =>
                        this.STATUS_MAP[key as keyof typeof this.STATUS_MAP] === selectedAppointmentData.status
                    ) || 'Draft'
                });

                // Set validation states to true for selected appointment
                this.isEventTypeValid = true;
                this.isVisitReasonValid = true;
                this.isVisitDateValid = true;

                // Disable inputs
                this.isEventTypeDisabled = true;
                this.isVisitReasonDisabled = true;
                this.isVisitDateDisabled = true;
                this.isNoteDisabled = true;
            }
        } else {
            // Clear form for new appointment
            this.eventTypeValue = '';
            this.visitReasonValue = '';
            this.visitDateValue = this.roundToNextHalfHour(new Date().toISOString());
            this.splitVisitDateTime(this.visitDateValue);
            this.noteValue = '';
            this.visitForm.patchValue({ status: 'Draft' });

            // Reset validation states
            this.isEventTypeValid = false;
            this.isVisitReasonValid = false;
            this.isVisitDateValid = false;

            // Enable inputs
            this.isEventTypeDisabled = false;
            this.isVisitReasonDisabled = false;
            this.isVisitDateDisabled = false;
            this.isNoteDisabled = false;
        }
    }

    // Form event handlers
    onFullNameChange(value: string) {
        // Read-only field, no action needed
        this.fullNameValue = value;
        this.validateFullName(value);
    }

    private validateFullName(value: string) {
        this.isFullNameValid = value.trim().length > 0;
        this.fullNameError = this.isFullNameValid ? '' : 'FULL_NAME_IS_REQUIRED';
        this.showError.fullName = !this.isFullNameValid;
    }

    onBirthDateChange(value: string) {
        this.birthDateValue = value;
        this.validateBirthDate(value);
    }

    private validateBirthDate(value: string) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!value) {
            this.isBirthDateValid = false;
            this.birthDateError = 'BIRTHDATE_IS_REQUIRED';
        } else if (!dateRegex.test(value)) {
            this.isBirthDateValid = false;
            this.birthDateError = 'INVALID_INPUT';
        } else {
            this.isBirthDateValid = true;
            this.birthDateError = '';
        }
        this.showError.birthDate = !this.isBirthDateValid;
    }

    onPatientIdChange(value: string) {
        this.patientIdValue = value;
        this.validatePatientId(value);
        console.log(value);

        // Clear appointment selection if patient ID is invalid
        if (!this.isPatientIdValid) {
            this.previousAppointments = ["Create new"];
            this.selectedAppointment = "Create new";
            this.clearForm();
        }
    }

    private validatePatientId(value: string) {
        if (!value) {
            this.isPatientIdValid = false;
            this.patientIdError = 'PATIENT_ID_IS_REQUIRED';
        } else if (!this.patientIdPattern.test(value)) {
            this.isPatientIdValid = false;
            this.patientIdError = 'INVALID_INPUT';
        } else {
            this.isPatientIdValid = true;
            this.patientIdError = '';
        }
        this.showError.patientId = !this.isPatientIdValid;

        if (this.isPatientIdValid) {
            console.log("load appointments");
            this.loadPreviousAppointments();
            // this.loadPatientInfo();
        } else {
            this.previousAppointments = ["Create new"];
            this.selectedAppointment = "Create new";
            this.clearForm();
            // this.clearPatientInfo();
        }
    }

    private loadPatientInfo() {
        if (!this.patientIdValue) return;

        this.patientService.getPatientReview(this.patientIdValue).subscribe({
            next: (data) => {
                this.patientInfo = data;
                this.birthDateValue = this.formatDate(data.birthday);
                console.log('Patient info loaded:', data);
            },
            error: (err) => {
                console.error('Error loading patient data:', err);
                this.patientIdError = 'Failed to load patient information';
                this.clearPatientInfo();
            }
        });
    }

    private clearPatientInfo() {
        this.patientInfo = null;
        this.birthDateValue = '';
    }

    private clearForm() {
        this.eventTypeValue = '';
        this.visitReasonValue = '';
        this.visitDateValue = this.roundToNextHalfHour(new Date().toISOString());
        this.splitVisitDateTime(this.visitDateValue);
        this.noteValue = '';
        this.visitForm.patchValue({ status: 'Draft' });

        // Reset validation states
        this.isVisitReasonValid = false;
        this.isVisitDateValid = false;

        // Enable inputs
        this.isEventTypeDisabled = false;
        this.isVisitReasonDisabled = false;
        this.isVisitDateDisabled = false;
        this.isNoteDisabled = false;
    }

    onEventTypeChange(value: string) {
        this.eventTypeValue = value;
        this.isEventTypeValid = value.trim().length > 0;
        this.eventTypeError = this.isEventTypeValid ? '' : 'EVENT_TYPE_IS_REQUIRED';
        this.showError.eventType = !this.isEventTypeValid;
    }

    onVisitReasonChange(value: string) {
        this.visitReasonValue = value;
        this.isVisitReasonValid = value.trim().length > 0;
        this.visitReasonError = this.isVisitReasonValid ? '' : 'VISIT_REASON_IS_REQUIRED';
        this.showError.visitReason = !this.isVisitReasonValid;
    }

    onVisitDateChange(value: string, type: 'date' | 'time') {
        console.log('onVisitDateChange called with value:', value, 'type:', type);
        
        if (type === 'date') {
            this.visitDate = value;
        } else {
            this.visitTime = value;
        }
        this.combineVisitDateTime();
        this.isVisitDateValid = this.visitDate.length > 0 && this.visitTime.length > 0;
        this.visitDateError = this.isVisitDateValid ? '' : 'VISIT_DATE_TIME_IS_REQUIRED';
        this.showError.visitDate = !this.isVisitDateValid;
        
        console.log('After date/time change - visitDate:', this.visitDate, 'visitTime:', this.visitTime);
        console.log('isVisitDateValid:', this.isVisitDateValid, 'visitDateValue:', this.visitDateValue);
        console.log('practitionerInfo available:', !!this.practitionerInfo, 'practitionerInfo.id:', this.practitionerInfo?.practitionerId);
        
        // Check for conflicts when both date and time are set
        if (this.isVisitDateValid) {
            // Ensure practitioner info is loaded before checking conflicts
            if (this.practitionerInfo?.practitionerId) {
                console.log('Practitioner info available, calling conflict check directly');
                this.checkAppointmentConflict();
            } else {
                console.log('Practitioner info not available, loading it first');
                // If practitioner info is not loaded yet, load it first
                this.loadDoctorDataAndCheckConflict();
            }
        } else {
            console.log('Visit date not valid, skipping conflict check');
        }
    }

    onVisitDateTimeChange(value: string) {
        console.log('onVisitDateTimeChange called with value:', value);
        
        // Parse "MM/DD/YYYY HH:MM" format from app-date-time-picker
        const dateTimeRegex = /^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/;
        const match = value.match(dateTimeRegex);
        
        if (match) {
            const [, mm, dd, yyyy, hh, min] = match;
            // Store date in MM/DD/YYYY format for internal use
            this.visitDate = `${mm}/${dd}/${yyyy}`;
            this.visitTime = `${hh}:${min}:00`;
            
            this.combineVisitDateTime();
            
            // Check if date and time are provided
            if (this.visitDate.length > 0 && this.visitTime.length > 0) {
                // Create a Date object for the selected date/time
                const selectedDateTime = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd), parseInt(hh), parseInt(min), 0);
                const currentDateTime = new Date();
                
                // Check if selected date/time is in the past
                if (selectedDateTime < currentDateTime) {
                    this.isVisitDateValid = false;
                    this.visitDateError = 'APPOINTMENT_DATE_CANNOT_BE_IN_THE_PAST';
                    this.showError.visitDate = true;
                    console.log('Selected date/time is in the past');
                    return; // Exit early, don't check for conflicts
                } else {
                    this.isVisitDateValid = true;
                    this.visitDateError = '';
                    this.showError.visitDate = false;
                }
            } else {
                this.isVisitDateValid = false;
                this.visitDateError = 'VISIT_DATE_TIME_IS_REQUIRED';
                this.showError.visitDate = true;
            }
            
            console.log('After date/time change - visitDate:', this.visitDate, 'visitTime:', this.visitTime);
            console.log('isVisitDateValid:', this.isVisitDateValid, 'visitDateValue:', this.visitDateValue);
            
            // Check for conflicts when both date and time are set
            if (this.isVisitDateValid) {
                // Ensure practitioner info is loaded before checking conflicts
                if (this.practitionerInfo?.practitionerId) {
                    console.log('Practitioner info available, calling conflict check directly');
                    this.checkAppointmentConflict();
                } else {
                    console.log('Practitioner info not available, loading it first');
                    // If practitioner info is not loaded yet, load it first
                    this.loadDoctorDataAndCheckConflict();
                }
            } else {
                console.log('Visit date not valid, skipping conflict check');
            }
        } else {
            console.log('Invalid date/time format:', value);
        }
    }

    private splitVisitDateTime(dateTime: string) {
        if (!dateTime) return;
        
        // Parse datetime string manually to avoid timezone conversion issues
        // Expected format: YYYY-MM-DDTHH:mm:ss
        const isoRegex = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/;
        const match = dateTime.match(isoRegex);
        
        if (match) {
            // Extract components from the string directly (as local time)
            const [, yyyy, mm, dd, hh, min, ss] = match;
            this.visitDate = `${mm}/${dd}/${yyyy}`;
            this.visitTime = `${hh}:${min}:${ss}`;
        }
    }

    private combineVisitDateTime() {
        console.log('combineVisitDateTime called - visitDate:', this.visitDate, 'visitTime:', this.visitTime);
        
        // Combine visitDate and visitTime into ISO-like string for visitDateValue (as local time)
        if (this.visitDate && this.visitTime) {
            // visitDate is MM/DD/YYYY, visitTime is HH:mm:ss
            const [mm, dd, yyyy] = this.visitDate.split('/');
            const [hh, min, ss] = this.visitTime.split(':');
            console.log('Parsed date parts - mm:', mm, 'dd:', dd, 'yyyy:', yyyy);
            console.log('Parsed time parts - hh:', hh, 'min:', min, 'ss:', ss);
            
            // Don't add 'Z' suffix - treat as local time, not UTC
            const dateString = `${yyyy}-${mm}-${dd}T${hh}:${min}:${ss}`;
            console.log('Constructed date string:', dateString);
            
            this.visitDateValue = dateString;
            console.log('Final visitDateValue:', this.visitDateValue);
        } else {
            console.log('Cannot combine date/time - missing values. visitDate:', this.visitDate, 'visitTime:', this.visitTime);
        }
    }

    isFormValid(): boolean {

        if(this.patientId) {
            return this.isEventTypeValid &&
                this.isVisitReasonValid &&
                this.isVisitDateValid &&
                this.visitForm.valid;
        } else {
            // If an existing appointment is selected, form is always valid
            if (this.selectedAppointment && this.selectedAppointment !== "Create new") {
                return true;
            }

            // For new appointments, check all required fields
            return this.isEventTypeValid &&
                this.isVisitReasonValid &&
                this.isVisitDateValid &&
                this.visitForm.valid;
        }
        
    }

    private getStatusValue(status: string): number {
        return this.STATUS_MAP[status as keyof typeof this.STATUS_MAP] || 0;
    }

    submitForm(): void {
        if (this.selectedAppointment && this.selectedAppointment !== 'Create new') {
            this.router.navigate(['/patient-review', this.patientIdValue, this.selectedAppointment]);
            return;
        }

        if (this.isFormValid()) {
            console.log("form is valid");
            this.loading = true;

            const payload: CreateAppointmentDto = {
                fullName: this.patientInfo?.fullName || '',
                birthDate: this.birthDateValue ? new Date(this.birthDateValue).toISOString() : '',
                patientId: this.patientIdValue,
                eventType: this.eventTypeValue,
                visitReason: this.visitReasonValue,
                clinicId: this.practitionerInfo?.clinicId || 0,
                status: this.visitForm.get('status')?.value || 'Draft',
                practitionerId: this.practitionerInfo?.id || 'ed09aecd-d1e1-49c3-9f6e-ec56b5c798af',
                visitDate: this.visitDateValue || '', // Send local datetime string directly without UTC conversion
                notes: this.noteValue
            };

            this.patientService.submitVisitEvent(payload).subscribe({
                next: (res) => {
                    console.log("save result", res)
                    this.showSuccessMessage();
                    setTimeout(() => {
                        // this.router.navigate(['/patient-overview']);
                        this.router.navigate(['/patient-review', this.patientIdValue, res.data]);
                    }, 500);
                },
                error: (err) => {
                    this.showErrorMessage(err);
                    this.loading = false;
                },
                complete: () => {
                    this.loading = false;
                }
            });
        } else {
            console.log('Form validation failed');
            // Trigger validation messages for all fields
            this.validateFullName(this.fullNameValue);
            this.validateBirthDate(this.birthDateValue);
            this.validatePatientId(this.patientIdValue);
            this.onEventTypeChange(this.eventTypeValue);
            this.onVisitReasonChange(this.visitReasonValue);
            this.onVisitDateChange(this.visitDateValue, 'date'); // Pass 'date' type
            this.onVisitDateChange(this.visitDateValue, 'time'); // Pass 'time' type
        }
    }

    closeForm() {
        // Check if user came from a shortcut on home page
        const shortcutDest = localStorage.getItem('shortcut_destination');
        if (shortcutDest) {
            // User came from shortcut, go back to home
            localStorage.removeItem('shortcut_destination');
            this.router.navigate(['/home']);
        } else {
            // User came from elsewhere, go to patient overview
            this.router.navigate(['/patient-overview']);
        }
    }


    private showSuccessMessage() {
        const message = this.translationService['translate'].instant('APPOINTMENT_CREATED_SUCCESSFULLY!');
        const title = this.translationService['translate'].instant('Success');
        this.toastr.success(message, title, {
            timeOut: 3000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
        });
    }

    private showErrorMessage(error: any) {
        let errorMessage = error?.error?.message;
        if (!errorMessage) {
            errorMessage = this.translationService['translate'].instant('FAILED_TO_CREATE_APPOINTMENT!');
        }
        const title = this.translationService['translate'].instant('Error');
        this.toastr.error(errorMessage, title, {
            timeOut: 5000,
            positionClass: 'toast-top-right',
            progressBar: true,
            closeButton: true
        });
    }

    private roundToNextHalfHour(dateString: string): string {
        const date = new Date(dateString);
        let minutes = date.getMinutes();
        if (minutes < 5) {
            date.setMinutes(0, 0, 0);
        } else if (minutes < 30) {
            date.setMinutes(30, 0, 0);
        } else if (minutes < 35) {
            date.setMinutes(30, 0, 0);
        } else {
            date.setHours(date.getHours() + 1);
            date.setMinutes(0, 0, 0);
        }
        // Return local time string instead of UTC
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const hh = String(date.getHours()).padStart(2, '0');
        const min = String(date.getMinutes()).padStart(2, '0');
        const ss = String(date.getSeconds()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}T${hh}:${min}:${ss}`;
    }

    private checkAppointmentConflict() {
        console.log('Checking conflict - practitionerInfo:', this.practitionerInfo);
        console.log('Checking conflict - visitDateValue:', this.visitDateValue);
        
        if (!this.practitionerInfo?.practitionerId || !this.visitDateValue) {
            console.warn('Cannot check conflict: practitionerInfo.id or visitDateValue is missing');
            console.warn('practitionerInfo:', this.practitionerInfo);
            console.warn('visitDateValue:', this.visitDateValue);
            return;
        }

        this.isCheckingConflict = true;
        this.hasConflict = false;

        console.log('Calling conflict check API with practitionerId:', this.practitionerInfo.practitionerId, 'and dateTime:', this.visitDateValue);

        this.appointmentService.checkAppointmentConflict(
            this.practitionerInfo.practitionerId, 
            this.visitDateValue
        ).subscribe({
            next: (response) => {
                console.log('Conflict check response:', response);
                this.isCheckingConflict = false;
                this.hasConflict = response.data;
                
                if (this.hasConflict) {
                    console.log('Conflict detected, showing dialog');
                    this.showConflictDialog();
                } else {
                    console.log('No conflict detected');
                }
            },
            error: (error) => {
                this.isCheckingConflict = false;
                console.error('Error checking appointment conflict:', error);
                // Show a toast message to the user
                this.toastr.warning('Unable to check for appointment conflicts. Please try again.', 'Warning');
            }
        });
    }

    private showConflictDialog() {
        const practitionerName = this.practitionerInfo?.fullName || 'the selected practitioner';
        const dialogRef = this.dialog.open(ConflictDialogComponent, {
            width: '400px',
            data: {
                message: `This time slot is already booked for ${practitionerName}. Please choose a different date or time.`,
                title: 'Time Slot Unavailable'
            }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result === 'change') {
                // User wants to change the time
                this.visitDateValue = this.roundToNextHalfHour(new Date().toISOString());
                this.splitVisitDateTime(this.visitDateValue);
            }
        });
    }
} 