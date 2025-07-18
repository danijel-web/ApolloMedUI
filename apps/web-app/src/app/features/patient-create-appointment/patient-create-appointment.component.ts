import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService, PatientDto } from '../../services/patient/patient.service';
import { DoctorService, DoctorDto } from '../../services/doctor/doctor.service';
import { AppointmentService, CreateAppointmentDto } from '../../services/appointment/appointment.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';
import { AppDateTimePickerComponent } from '../../shared/components/app-date-time-picker/app-date-time-picker.component';
import { TranslateModule } from '@ngx-translate/core';
import { AppSelectComponent } from '../patient-review/components/app-select/app-select.component';

@Component({
    selector: 'app-patient-create-appointment',
    standalone: true,
    imports: [
        SharedUiModule,
        CommonModule,
        ReactiveFormsModule,
        FormsModule,
        MatRadioModule,
        AppInputComponent,
        AppDateTimePickerComponent,
        TranslateModule,
        AppSelectComponent
    ],
    templateUrl: './patient-create-appointment.component.html',
    styleUrls: ['./patient-create-appointment.component.css']
})
export class PatientCreateAppointmentComponent implements OnInit {
    patientId: string;
    isPatientIdSet: boolean = false;
    patientInfo: PatientDto | null = null;
    doctorInfo: DoctorDto | null = null;
    isLoading = true;
    error: string | null = null;

    // Form related properties
    visitForm: FormGroup;
    namePattern = /^[a-zA-Z\s]{2,50}$/;
    patientIdPattern = /^\d{6}-\d{3}[A-Z]$/;

    // Form control values
    birthDateValue = '';
    patientIdValue = '';
    eventTypeValue = '';
    visitReasonValue = '';
    doctorValue = '';
    visitDateValue = this.roundToNextHalfHour(new Date().toISOString());
    noteValue = '';

    // Input states
    isEventTypeDisabled = false;
    isVisitReasonDisabled = false;
    isVisitDateDisabled = false;
    isNoteDisabled = false;

    // Previously booked appointments
    previousAppointments: string[] = [];
    selectedAppointment: string | null = null;
    appointmentData: any[] = [];

    // Validation states
    isBirthDateValid = false;
    isPatientIdValid = false;
    isEventTypeValid = false;
    isVisitReasonValid = false;
    isVisitDateValid = true;

    // Status mapping
    private readonly STATUS_MAP = {
        'Draft': 0,
        'Completed': 1,
        'Approved': 2
    };

    // Error messages
    birthDateError = '';
    patientIdError = '';
    eventTypeError = '';
    visitReasonError = '';
    visitDateError = '';

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private patientService: PatientService,
        private doctorService: DoctorService,
        private appointmentService: AppointmentService,
        private fb: FormBuilder,
        private snackBar: MatSnackBar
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
        this.patientService.getPatientReview(this.patientId).subscribe({
            next: (data) => {
                this.patientInfo = data;
                this.birthDateValue = this.formatDate(data.birthday);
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
        // For now, using doctor ID 1
        const doctorId = "1";
        this.doctorService.getDoctorById(doctorId).subscribe({
            next: (data) => {
                console.log('Doctor data:', data);
                this.doctorInfo = data;
                this.doctorValue = data.fullName;
                this.isLoading = false;
            },
            error: (err) => {
                this.error = 'Failed to load doctor information';
                this.isLoading = false;
                console.error('Error loading doctor data:', err);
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
    }

    onFullNameValidation(isValid: boolean) {
        // Read-only field, no validation needed
    }

    onBirthDateChange(value: string) {
        this.birthDateValue = value;
        this.validateBirthDate(value);
    }

    private validateBirthDate(value: string) {
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
        this.isBirthDateValid = dateRegex.test(value) && value.length > 0;
        this.birthDateError = this.isBirthDateValid ? '' : 'Please enter a valid date in YYYY-MM-DD format';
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
        this.isPatientIdValid = this.patientIdPattern.test(value) && value.length > 0;
        this.patientIdError = this.isPatientIdValid ? '' : 'Please enter a valid patient ID (format: 123456-789A)';
        
        if (this.isPatientIdValid) {
            console.log("load appointments");
            this.loadPreviousAppointments();
        } else {
            this.previousAppointments = ["Create new"];
            this.selectedAppointment = "Create new";
            this.clearForm();
        }
    }

    onPatientIdValidation(isValid: boolean) {
        this.isPatientIdValid = isValid;
        this.patientIdError = this.isPatientIdValid ? '' : 'Please enter a valid patient ID (format: 123456-789A)';
        
        if (this.isPatientIdValid) {
            console.log("load appointments");
            this.loadPreviousAppointments();
            this.loadPatientInfo();
        } else {
            this.previousAppointments = ["Create new"];
            this.selectedAppointment = "Create new";
            this.clearForm();
            this.clearPatientInfo();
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
        this.noteValue = '';
        this.visitForm.patchValue({ status: 'Draft' });
        
        // Enable inputs
        this.isEventTypeDisabled = false;
        this.isVisitReasonDisabled = false;
        this.isVisitDateDisabled = false;
        this.isNoteDisabled = false;
    }

    onEventTypeChange(value: string) {
        this.eventTypeValue = value;
        this.isEventTypeValid = value.trim().length > 0;
        this.eventTypeError = this.isEventTypeValid ? '' : 'Event type is required';
    }

    onVisitReasonChange(value: string) {
        this.visitReasonValue = value;
        this.isVisitReasonValid = value.trim().length > 0;
        this.visitReasonError = this.isVisitReasonValid ? '' : 'Visit reason is required';
    }

    onVisitDateChange(value: string) {
        this.visitDateValue = value;
        this.isVisitDateValid = value.length > 0;
        this.visitDateError = this.isVisitDateValid ? '' : 'Visit date is required';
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

    submitForm() {
        console.log('Submit form called');

        if (this.selectedAppointment && this.selectedAppointment !== 'Create new') {
            // If an existing appointment is selected, just navigate to patient page
            console.log('Navigating to patient review with ID:', this.patientIdValue);
            this.router.navigate(['/patient-review', this.patientIdValue, this.selectedAppointment]);
            return;
        }

        if (this.isFormValid()) {
            // Normalize the date to ISO format
            const appointmentDateTime = this.visitDateValue;

            const appointmentData: CreateAppointmentDto = {
                patientId: this.patientInfo?.id || 0,
                doctorId: "7cd4b367-3baa-41d0-641c-08dd9dc5050b",
                "doctorName": "Jari Lehtinen",
                "doctorDepartment": "Cardiology",
                eventType: this.eventTypeValue,
                visitReason: this.visitReasonValue,
                status: this.getStatusValue(this.visitForm.get('status')?.value),
                appointmentDateTime: appointmentDateTime,
                note: this.noteValue
            };

            console.log('Submitting appointment data:', JSON.stringify(appointmentData));

            // this.appointmentService.createAppointment(appointmentData).subscribe({
            //     next: (response) => {
            //         console.log('Appointment creation response:', response);
            //         if (response.success) {
            //             this.showSuccessMessage();
            //             // Navigate back to patient overview after successful creation
            //             setTimeout(() => {
            //                 this.router.navigate(['/patient-overview']);
            //             }, 2000);
            //         } else {
            //             this.showErrorMessage({ error: { message: response.message } });
            //         }
            //     },
            //     error: (error) => {
            //         console.error('Appointment creation error:', error);
            //         this.showErrorMessage(error);
            //     }
            // });
            this.router.navigate(['/patient-review', this.patientIdValue, this.generateRandomAppointmentId()]);
        } else {
            console.log('Form validation failed');
            // Trigger validation messages for all fields
            this.validateBirthDate(this.birthDateValue);
            this.validatePatientId(this.patientIdValue);
            this.onEventTypeChange(this.eventTypeValue);
            this.onVisitReasonChange(this.visitReasonValue);
            this.onVisitDateChange(this.visitDateValue);

            // Show validation errors in snackbar
            this.showValidationErrors();
        }
    }

    generateRandomAppointmentId(): string {
        // 6 random digits
        const digits = Math.floor(100000 + Math.random() * 900000).toString();
    
        // 3 random uppercase letters
        const letters = Array.from({ length: 3 }, () =>
            String.fromCharCode(65 + Math.floor(Math.random() * 26))
        ).join('');
    
        // 2 random digits
        const lastDigits = Math.floor(10 + Math.random() * 90).toString();
    
        return `${digits}-${letters}-${lastDigits}`;
    }

    closeForm() {
        this.router.navigate(['/patient-overview']);
    }

    private showValidationErrors() {
        const errors = [];

        if (!this.isEventTypeValid) {
            errors.push('Event Type is required');
        }
        if (!this.isVisitReasonValid) {
            errors.push('Visit Reason is required');
        }
        if (!this.isVisitDateValid) {
            errors.push('Visit Date is required');
        }

        if (errors.length > 0) {
            this.snackBar.open(
                'Please fix the following errors:\n' + errors.join('\n'),
                'Close',
                {
                    duration: 5000,
                    panelClass: ['error-snackbar'],
                    horizontalPosition: 'center',
                    verticalPosition: 'top'
                }
            );
        }
    }

    private showSuccessMessage() {
        this.snackBar.open(
            'Appointment created successfully!',
            'Close',
            {
                duration: 3000,
                panelClass: ['success-snackbar'],
                horizontalPosition: 'center',
                verticalPosition: 'top'
            }
        );
    }

    private showErrorMessage(error: any) {
        const errorMessage = error?.error?.message || 'Failed to create appointment. Please try again.';
        this.snackBar.open(
            errorMessage,
            'Close',
            {
                duration: 5000,
                panelClass: ['error-snackbar'],
                horizontalPosition: 'center',
                verticalPosition: 'top'
            }
        );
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
        return date.toISOString();
    }
} 