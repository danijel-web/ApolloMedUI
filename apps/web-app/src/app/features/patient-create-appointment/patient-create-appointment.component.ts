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
        TranslateModule
    ],
    templateUrl: './patient-create-appointment.component.html',
    styleUrls: ['./patient-create-appointment.component.css']
})
export class PatientCreateAppointmentComponent implements OnInit {
    patientId: string;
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
    visitDateValue = new Date().toISOString();
    noteValue = '';

    // Validation states
    isBirthDateValid = false;
    isPatientIdValid = false;
    isEventTypeValid = false;
    isVisitReasonValid = false;
    isVisitDateValid = false;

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
        this.visitForm = this.fb.group({
            status: ['Draft', Validators.required]
        });
    }

    ngOnInit() {
        this.loadData();
    }

    private formatDate(dateString: string): string {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    private loadData() {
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
        const doctorId = "7cd4b367-3baa-41d0-641c-08dd9dc5050b";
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
    }

    private validatePatientId(value: string) {
        this.isPatientIdValid = this.patientIdPattern.test(value) && value.length > 0;
        this.patientIdError = this.isPatientIdValid ? '' : 'Please enter a valid patient ID (format: 123456-789A)';
    }

    onPatientIdValidation(isValid: boolean) {
        this.isPatientIdValid = isValid;
        this.patientIdError = this.isPatientIdValid ? '' : 'Please enter a valid patient ID (format: 123456-789A)';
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
        let isValid = this.isEventTypeValid &&
            this.isVisitReasonValid &&
            this.isVisitDateValid;

        // console.log("isValid", isValid);
        return this.isEventTypeValid &&
            this.isVisitReasonValid &&
            this.isVisitDateValid &&
            this.visitForm.valid;
    }

    private getStatusValue(status: string): number {
        return this.STATUS_MAP[status as keyof typeof this.STATUS_MAP] || 0;
    }

    submitForm() {
        console.log('Submit form called');

        if (this.isFormValid()) {
            // Normalize the date to ISO format
            const appointmentDateTime = new Date(this.visitDateValue).toISOString();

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
            // return;
            this.appointmentService.createAppointment(appointmentData).subscribe({
                next: (response) => {
                    console.log('Appointment creation response:', response);
                    if (response.success) {
                        this.showSuccessMessage();
                        // Navigate back to patient overview after successful creation
                        setTimeout(() => {
                            this.router.navigate(['/patient-overview']);
                        }, 2000);
                    } else {
                        this.showErrorMessage({ error: { message: response.message } });
                    }
                },
                error: (error) => {
                    console.error('Appointment creation error:', error);
                    this.showErrorMessage(error);
                }
            });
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
} 