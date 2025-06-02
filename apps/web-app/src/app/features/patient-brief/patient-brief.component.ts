import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { PatientService, PatientBrief } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-patient-brief',
  standalone: true,
  imports: [MatCardModule, RouterModule, CommonModule, MatProgressSpinnerModule, TranslateModule],
  templateUrl: './patient-brief.component.html',
  styleUrls: ['./patient-brief.component.css']
})
export class PatientBriefComponent implements OnInit {
    patientId: string | null = null;
    patient: PatientBrief | null = null;
    isLoading: boolean = false;
    error: string | null = null;

    constructor(
      private route: ActivatedRoute,
      private router: Router,
      private patientService: PatientService
    ) { }

    createVisit() {
        if (this.patientId) {
            this.router.navigate(['/patient', this.patientId, 'create-appointment']);
        }
    }

    viewPatient() {
        if (this.patientId) {
            this.router.navigate(['/patient-review', this.patientId]);
        }
    }

    ngOnInit(): void {
        // Get patientId from URL parameter
        this.patientId = this.route.snapshot.paramMap.get('patientId');
        console.log('Patient ID from URL:', this.patientId); // Debug log
        
        if (this.patientId) {
            this.loadPatientData();
        } else {
            this.error = 'Patient ID is required';
        }
    }

    private loadPatientData(): void {
        this.isLoading = true;
        this.error = null;

        this.patientService.getPatientBrief(this.patientId!).subscribe({
            next: (data) => {
                this.patient = data;
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error loading patient data:', error);
                this.error = 'Failed to load patient data. Please try again later.';
                this.isLoading = false;
            }
        });
    }

    calculateAge(birthday: string): number {
        const birthDate = new Date(birthday);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        
        return age;
    }
} 