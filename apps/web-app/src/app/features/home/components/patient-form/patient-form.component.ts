import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { PatientVisit } from '@shared/models/PatientVisit.model';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { PatientService } from 'apps/web-app/src/app/services/api/patient.service';
import { Router } from '@angular/router';
import { formatDate } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
@Component({
  selector: 'app-patient-form',
  imports: [SharedUiModule, FormsModule],
  templateUrl: './patient-form.component.html'
})
export class PatientFormComponent {
  visitForm: FormGroup;

  constructor(private fb: FormBuilder, private patientService: PatientService, private router: Router, private toastr: ToastrService) {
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
        visitDate: formData.visitDate
          ? formatDate(formData.visitDate, 'yyyy-MM-dd', 'en-US')
          : null
      };

      this.patientService.submitVisitEvent(payload).subscribe({
        next: () => {
          console.log('Submitted successfully');
          this.toastr.success('Appointment registered successfully');
          this.router.navigate(['/home']);
        },
        error: (err) => {
        this.toastr.error('Failed to submit form');
        console.error('Submission failed', err);
      }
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
