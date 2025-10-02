import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { PatientService, PatientDto } from '../../services/patient/patient.service';
import { PractitionerService, PractitionerDto } from '../../services/practitioner/practitioner.service';
import { AppointmentService, CreateAppointmentDto } from '../../services/appointment/appointment.service';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, FormsModule, FormControl } from '@angular/forms';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { TranslateModule } from '@ngx-translate/core';
import { AppSelectComponent } from '../patient-review/components/app-select/app-select.component';
import { TranslationService } from '@shared/services/translation.service';
import { FormLimits } from '@shared/constants/form-limits.enum';
import { ValidationPatterns } from '@shared/pattern/validation-patterns';
import { forkJoin } from 'rxjs';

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
        TranslateModule,
        AppSelectComponent
    ],
    templateUrl: './patient-create-appointment.component.html',
    styleUrls: ['./patient-create-appointment.component.scss']
})
export class PatientCreateAppointmentComponent implements OnInit {
    private static readonly STATUS_MAP = Object.freeze({
        Draft: 0,
        Completed: 1,
        Approved: 2
    });

    // State variables
    patientId: string = '';
    patientInfo: PatientDto | null = null;
    practitionerInfo: PractitionerDto | null = null;
    isLoading = false;
    error: string | null = null;

    FormLimits = FormLimits;
    visitForm!: FormGroup;

    previousAppointments: string[] = ['Create new'];
    appointmentData: any[] = [];

    constructor(
        private _route: ActivatedRoute,
        private _router: Router,
        private _patientService: PatientService,
        private _practitionerService: PractitionerService,
        private _appointmentService: AppointmentService,
        private _fb: FormBuilder,
        private _toastr: ToastrService,
        private _translationService: TranslationService
    ) {
        this.patientId = this._route.snapshot.paramMap.get('patientId') || '';
        this.initializeForm();
    }

    ngOnInit(): void {
        this.loadData();
        this.setupFormListeners();
    }

    private initializeForm(): void {
        const defaultDateTime = this.roundToNextHalfHour(new Date().toISOString());
        const { date, time } = this.splitDateTime(defaultDateTime);

        this.visitForm = this._fb.group({
            fullName: new FormControl({ value: '', disabled: true }, [Validators.required]),
            birthDate: new FormControl({ value: '', disabled: true }, [Validators.required, Validators.pattern(ValidationPatterns.isoDate)]),
            patientId: new FormControl({ value: '', disabled: true }, [Validators.required, Validators.pattern(ValidationPatterns.patientId)]),
            selectedAppointment: new FormControl('Create new'),
            eventType: new FormControl('', [Validators.required, Validators.maxLength(FormLimits.ShortText), Validators.pattern(ValidationPatterns.alphaNumSpaces)]),
            visitReason: new FormControl('', [Validators.required, Validators.maxLength(FormLimits.ExtraLongText), Validators.pattern(ValidationPatterns.alphaNumSpacesPunct)]),
            status: new FormControl('Draft', [Validators.required]),
            visitDate: new FormControl(date, [Validators.required]),
            visitTime: new FormControl(time, [Validators.required]),
            note: new FormControl('', [Validators.maxLength(FormLimits.ExtraLongText), Validators.pattern(ValidationPatterns.alphaNumSpacesPunct)])
        });
    }

    private setupFormListeners(): void {
        this.visitForm.controls['selectedAppointment'].valueChanges.subscribe(value => {
            this.handleAppointmentSelection(value);
        });
    }

    private handleAppointmentSelection(value: string): void {
        if (value === 'Create new') {
            this.resetFormToCreateNew();
            return;
        }

        const selected = this.appointmentData.find(app => app.id === value);
        if (!selected) return;

        const { date, time } = this.splitDateTime(selected.dateTime);

        this.visitForm.patchValue({
            eventType: selected.eventType,
            visitReason: selected.reason,
            visitDate: date,
            visitTime: time,
            note: selected.note,
            status: this.getStatusKey(selected.status)
        });

        // Disable editing for existing appointments
        this.visitForm.controls['eventType'].disable();
        this.visitForm.controls['visitReason'].disable();
        this.visitForm.controls['visitDate'].disable();
        this.visitForm.controls['visitTime'].disable();
        this.visitForm.controls['note'].disable();
    }

    private resetFormToCreateNew(): void {
        const defaultDateTime = this.roundToNextHalfHour(new Date().toISOString());
        const { date, time } = this.splitDateTime(defaultDateTime);

        this.visitForm.patchValue({
            eventType: '',
            visitReason: '',
            visitDate: date,
            visitTime: time,
            note: '',
            status: 'Draft'
        });

        this.visitForm.controls['eventType'].enable();
        this.visitForm.controls['visitReason'].enable();
        this.visitForm.controls['visitDate'].enable();
        this.visitForm.controls['visitTime'].enable();
        this.visitForm.controls['note'].enable();

        this.visitForm.controls['eventType'].markAsPristine();
        this.visitForm.controls['visitReason'].markAsPristine();
    }

    // Map numeric status to key name
    private getStatusKey(statusValue: number): string {
        return (Object.keys(PatientCreateAppointmentComponent.STATUS_MAP) as Array<keyof typeof PatientCreateAppointmentComponent.STATUS_MAP>)
            .find(k => PatientCreateAppointmentComponent.STATUS_MAP[k] === statusValue) || 'Draft';
    }

    submitForm(): void {
        if (this.visitForm.invalid) {
            this.visitForm.markAllAsTouched();
            return;
        }

        this.isLoading = true;
        const formValue = this.visitForm.getRawValue();
        const visitDateTime = this.combineDateTime(formValue.visitDate, formValue.visitTime);

        const payload: CreateAppointmentDto = {
            fullName: this.patientInfo?.fullName || formValue.fullName,
            birthDate: formValue.birthDate ? new Date(formValue.birthDate).toISOString() : '',
            patientId: this.patientId,
            eventType: formValue.eventType,
            visitReason: formValue.visitReason,
            clinicId: this.practitionerInfo?.clinicId || 0,
            status: formValue.status,
            practitionerId: this.practitionerInfo?.id!,
            visitDate: visitDateTime,
            notes: formValue.note
        };

        this._patientService.submitVisitEvent(payload).subscribe({
            next: (res) => {
                this.showSuccessMessage();
                setTimeout(() => {
                    this._router.navigate(['/patient-review', this.patientId, res.data]);
                }, 500);
            },
            error: (err) => {
                this.showErrorMessage(err);
                this.isLoading = false;
            },
            complete: () => {
                this.isLoading = false;
            }
        });
    }

    closeForm(): void {
        this._router.navigate(['/patient-overview']);
    }

    // --- GETTERS for template binding ---
    get fullNameControl() { return this.visitForm.controls['fullName']; }
    get birthDateControl() { return this.visitForm.controls['birthDate']; }
    get patientIdControl() { return this.visitForm.controls['patientId']; }
    get eventTypeControl() { return this.visitForm.controls['eventType']; }
    get visitReasonControl() { return this.visitForm.controls['visitReason']; }
    get statusControl() { return this.visitForm.controls['status']; }
    get visitDateControl() { return this.visitForm.controls['visitDate']; }
    get visitTimeControl() { return this.visitForm.controls['visitTime']; }
    get noteControl() { return this.visitForm.controls['note']; }
    get selectedAppointmentControl() { return this.visitForm.controls['selectedAppointment']; }

    // Combined datetime for display
    get combinedDateTime(): string {
        const date = this.visitForm.controls['visitDate'].value;
        const time = this.visitForm.controls['visitTime'].value;
        return date && time ? `${date} ${time}` : '';
    }

    private loadData(): void {
        if (!this.patientId) {
            this.error = 'No patient ID provided';
            return;
        }

        this.isLoading = true;

        try {
            const idTokenClaimsStr = localStorage.getItem('id_token_claims_obj');
            if (!idTokenClaimsStr) throw new Error('No token claims found');
            const idTokenClaims = JSON.parse(idTokenClaimsStr);
            const userId = idTokenClaims.sub;

            forkJoin({
                patient: this._patientService.getPatientBrief(this.patientId),
                practitioner: this._practitionerService.getPractitionerByUserId(userId)
            }).subscribe({
                next: result => {
                    this.patientInfo = result.patient;
                    this.practitionerInfo = result.practitioner;

                    this.loadPreviousAppointments();

                    this.visitForm.patchValue({
                        fullName: result.patient.fullName,
                        birthDate: this.formatDate(result.patient.birthday),
                        patientId: this.patientId
                    });

                    this.isLoading = false;
                },
                error: err => {
                    console.error(err);
                    this.error = 'Failed to load data';
                    this.isLoading = false;
                }
            });

        } catch (error) {
            console.error(error);
            this.error = 'Failed to load data';
            this.isLoading = false;
        }
    }

    private loadPreviousAppointments(): void {
        this.appointmentData = [
            { id: '394831-DDL-12', eventType: 'Checkup', reason: 'Regular health check', status: 1, doctorId: '', dateTime: '2024-03-15T10:00:00', note: 'Patient reported feeling well' },
            { id: '394832-DDL-13', eventType: 'Consultation', reason: 'Follow-up visit', status: 0, doctorId: '', dateTime: '2024-03-20T14:30:00', note: 'Review test results' },
            { id: '394833-DDL-14', eventType: 'Emergency', reason: 'Acute symptoms', status: 2, doctorId: '', dateTime: '2024-03-25T09:15:00', note: 'Urgent care required' }
        ];

        this.previousAppointments = ['Create new', ...this.appointmentData.map(a => a.id)];
    }

    // --- Helpers for date/time formatting ---
    private formatDate(dateString: string): string {
        try {
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            return `${year}-${month}-${day}`;
        } catch {
            return '';
        }
    }

    private splitDateTime(dateTime: string): { date: string; time: string } {
        if (!dateTime) return { date: '', time: '' };
        const d = new Date(dateTime);
        if (isNaN(d.getTime())) return { date: '', time: '' };
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        const date = `${mm}/${dd}/${yyyy}`;
        const hh = String(d.getHours()).padStart(2, '0');
        const min = String(d.getMinutes()).padStart(2, '0');
        const time = `${hh}:${min}:00`;
        return { date, time };
    }

    private combineDateTime(date: string, time: string): string {
        if (!date || !time) return '';
        const [mm, dd, yyyy] = date.split('/');
        const [hh, min, ss] = time.split(':');
        const dateObj = new Date(`${yyyy}-${mm}-${dd}T${hh}:${min}:${ss}`);
        return dateObj.toISOString();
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

    // --- Toastr messages ---
    private showSuccessMessage(): void {
        const message = this._translationService['translate'].instant('APPOINTMENT_CREATED_SUCCESSFULLY!');
        const title = this._translationService['translate'].instant('Success');
        this._toastr.success(message, title, { timeOut: 3000, positionClass: 'toast-top-right', progressBar: true, closeButton: true });
    }

    private showErrorMessage(error: any): void {
        let errorMessage = error?.error?.message || this._translationService['translate'].instant('FAILED_TO_CREATE_APPOINTMENT!');
        const title = this._translationService['translate'].instant('Error');
        this._toastr.error(errorMessage, title, { timeOut: 5000, positionClass: 'toast-top-right', progressBar: true, closeButton: true });
    }
}
