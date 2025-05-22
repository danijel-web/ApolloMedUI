import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { PatientVisit } from '@shared/models/PatientVisit.model';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';
import { AppInputComponent } from 'apps/web-app/src/app/components/app-input/app-input.component';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AppDateTimePickerComponent } from 'apps/web-app/src/app/components/app-date-time-picker/app-date-time-picker.component';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [SharedUiModule, FormsModule, AppInputComponent, AppDateTimePickerComponent],
  styleUrls: ['./patient-form.component.css'],
  templateUrl: './patient-form.component.html'
})
export class PatientFormComponent {
  visitForm: FormGroup;

  // Input values
  fullNameValue: string = '';
  birthDateValue: string = '';
  patientIdValue: string = '';
  eventTypeValue: string = '';
  visitReasonValue: string = '';
  doctorValue: string = 'Tuomas Veikko Kerola';
  visitDateValue: string = '';

  // Validation states
  isFullNameValid: boolean = true;
  isPatientIdValid: boolean = true;

  // RegExp patterns
  readonly emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  readonly phonePattern = /^\+?[0-9]{10,15}$/;
  readonly namePattern = /^[a-zA-Z\s]{2,50}$/;
  readonly patientIdPattern = /^[0-9]{6}-[0-9]{3}[A-Z]$/;

  constructor(private fb: FormBuilder, private homeService: HomeService) {
    this.visitForm = this.fb.group({
      fullName: ['', Validators.required],
      birthDate: ['', Validators.required],
      patientId: ['', Validators.required],
      eventType: [''],
      visitReason: [''],
      status: ['Draft'],
      doctor: [{ value: 'Tuomas Veikko Kerola', disabled: true }],
      visitDate: [new Date()],
      notes: [''],
    });
  }

  // Input change handlers
  onFullNameChange(value: string) {
    this.fullNameValue = value;
    this.visitForm.patchValue({ fullName: value });
  }

  onBirthDateChange(value: string) {
    this.birthDateValue = value;
    this.visitForm.patchValue({ birthDate: value });
  }

  onPatientIdChange(value: string) {
    this.patientIdValue = value;
    this.visitForm.patchValue({ patientId: value });
  }

  onEventTypeChange(value: string) {
    this.eventTypeValue = value;
    this.visitForm.patchValue({ eventType: value });
  }

  onVisitReasonChange(value: string) {
    this.visitReasonValue = value;
    this.visitForm.patchValue({ visitReason: value });
  }

  // Validation handlers
  onFullNameValidation(isValid: boolean) {
    this.isFullNameValid = isValid;
  }

  onPatientIdValidation(isValid: boolean) {
    this.isPatientIdValid = isValid;
  }

  onVisitDateChange(val: string) {
    this.visitDateValue = val;
    this.visitForm.patchValue({ visitDate: val });
  }

  submitForm(): void {
    if (this.visitForm.valid && this.isFullNameValid && this.isPatientIdValid) {
      const formData = this.visitForm.getRawValue();

      const payload: PatientVisit = {
        ...formData,
        birthDate: new Date(formData.birthDate).toISOString(),
        visitDate: new Date(formData.visitDate).toISOString()
      };

      this.homeService.submitVisitEvent(payload).subscribe({
        next: (res) => console.log('Submitted successfully', res),
        error: (err) => console.error('Submission failed', err)
      });
    } else {
      this.visitForm.markAllAsTouched();
    }
  }

  closeForm(): void {
    this.visitForm.reset({
      status: 'Draft',
      doctor: { value: 'Tuomas Veikko Kerola', disabled: true },
      visitDate: new Date(),
    });
    // Reset all input values
    this.fullNameValue = '';
    this.birthDateValue = '';
    this.patientIdValue = '';
    this.eventTypeValue = '';
    this.visitReasonValue = '';
    // Reset validation states
    this.isFullNameValid = true;
    this.isPatientIdValid = true;
  }

}
