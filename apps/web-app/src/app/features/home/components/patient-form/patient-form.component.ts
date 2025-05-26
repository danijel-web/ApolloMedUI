import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { PatientVisit } from '@shared/models/PatientVisit.model';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
@Component({
  selector: 'app-patient-form',
  imports: [SharedUiModule, FormsModule],
  templateUrl: './patient-form.component.html'
})
export class PatientFormComponent {
  visitForm: FormGroup;

  constructor(private fb: FormBuilder, private patientService: PatientService) {
    this.visitForm = this.fb.group({
      fullName: ['', Validators.required],
      birthDate: [''],
      patientId: [''],
      eventType: ['', Validators.required],
      visitReason: ['', Validators.required],
      status: ['Draft'],
      doctor: [{ value: 'Tuomas Veikko Kerola', disabled: true }],
      visitDate: [new Date(), Validators.required],
      notes: [''],
    });
  }

  submitForm(): void {
    if (this.visitForm.valid) {
      const formData = this.visitForm.getRawValue();

      const payload: PatientVisit = {
        ...formData,
        birthDate: new Date(formData.birthDate).toISOString(),
        visitDate: new Date(formData.visitDate).toISOString()
      };

      this.patientService.submitVisitEvent(payload).subscribe({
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
  }
}
