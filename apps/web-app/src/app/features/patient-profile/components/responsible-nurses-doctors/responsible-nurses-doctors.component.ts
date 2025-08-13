import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
@Component({
  selector: 'app-responsible-nurses-doctors',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppSelectComponent, AppInputComponent, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './responsible-nurses-doctors.component.html',
  styleUrls: ['./responsible-nurses-doctors.component.css']
})
export class ResponsibleNursesDoctorsComponent {
  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  @Input() patient: any;

  showAddModal = false;
  newResponsible = {
    practitionerName: '',
    role: '',
  };

  responsibleList: any[] = [];
  practitioners: any[] = [];
  practitionerNames: any[] = [];

  // Validation patterns
  namePattern = /.+/;

  // Validation state
  validation = {
    practitionerName: true,
  };

  showError = {
    practitionerName: false,
  };

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPractitioners().subscribe({
      next: (data) => {
        console.log("practitioners-data", data.data);
        this.practitionerNames = data.data.map((item: any) => item.fullName);
        this.practitioners = data.data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading responsible nurses and doctors information:', error);
        this.error = 'Failed to load responsible nurses and doctors information. Please try again later.';
        this.isLoading = false;
      }
    });

    this.patientService.getPatientResponsibleNursesDoctors(this.patient.id).subscribe({
      next: (data) => {
        console.log("responsible-nurses-doctors-data", data.data);
        this.responsibleList = data.data ? data.data : [];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading responsible nurses and doctors information:', error);
        this.error = 'Failed to load responsible nurses and doctors information. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  openAddModal() {
    this.showAddModal = true;
    this.newResponsible = {
      practitionerName: '',
      role: '',
    };
    this.validation = {
      practitionerName: true
    };
    this.showError = {
      practitionerName: false
    };
  }

  error: string | null = null;
  isLoading: boolean = false;

  closeAddModal() {
    this.showAddModal = false;
  }

  saveNewResponsible() {
   const validPractitionerName = this.newResponsible.practitionerName !== '';
   this.showError.practitionerName = !validPractitionerName;

    if (!validPractitionerName) {
      return;
    }

    this.responsibleList.push({
      practitionerId: this.practitioners.find(p => p.fullName === this.newResponsible.practitionerName)?.practitionerId,
      patientId: this.patient.id,
      practitionerName: this.newResponsible.practitionerName,
      role: this.newResponsible.role,
      assignedOn: new Date().toISOString()
    });
    this.closeAddModal();
  }

  removeResponsible(index: number) {
    this.responsibleList.splice(index, 1);
  }

  save() {
    this.patientService.savePatientResponsibleNursesDoctors(this.responsibleList).subscribe({
      next: (data) => {
        console.log("responsible-nurses-doctors-data", data);
        this.notificationService.showSuccess('Responsible nurses and doctors saved successfully');
      },
      error: (error) => {
        console.error('Error loading expressions of will information:', error);
        this.error = 'Failed to load expressions of will information. Please try again later.';
      }
    });
  }

  onPractitionerNameChange(value: string) {
    this.newResponsible.practitionerName = value;
    this.newResponsible.role = value.includes('Dr') ? 'Doctor' : 'Nurse';
    if (value) {
      this.showError.practitionerName = false;
    }
  }
} 