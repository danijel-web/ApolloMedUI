import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { PatientVisit } from '@shared/models/PatientVisit.model';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { HomeService } from 'apps/web-app/src/app/services/api/home.service';

@Component({
  selector: 'app-patient-form',
  imports: [SharedUiModule, FormsModule],
  templateUrl: './patient-form.component.html'
})
export class PatientFormComponent {
  visitForm: FormGroup;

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

  submitForm(): void {
    if (this.visitForm.valid) {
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
  }
}
