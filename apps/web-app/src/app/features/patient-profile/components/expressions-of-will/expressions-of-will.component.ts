import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-expressions-of-will',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './expressions-of-will.component.html',
  styleUrls: ['./expressions-of-will.component.css']
})
export class ExpressionsOfWillComponent {
  @Input() patient: any;
  livingWillText: string = '';
  organDonationPreference: string = "not-expressed";

  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  error: string | null = null;
  isLoading: boolean = false;

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientExpressionsOfWill(this.patient.id).subscribe({
      next: (data) => {
        this.livingWillText = data.data?.livingWillText;
        const pref = data.data?.organDonationPreference;
        if (pref === 1 || pref === '1') {
          this.organDonationPreference = 'not-expressed';
        } else if (pref === 2 || pref === '2') {
          this.organDonationPreference = 'not-donate';
        } else if (pref === 3 || pref === '3') {
          this.organDonationPreference = 'donate';
        } else {
          this.organDonationPreference = 'not-expressed'; // fallback/default
        }

        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error loading expressions of will information:', error);
        this.error = 'Failed to load expressions of will information. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  save() {
    let expressionsOfWill = {
      patientId: this.patient.id,
      livingWillText: this.livingWillText,
      organDonationPreference: this.organDonationPreference == "not-expressed" ? 1 : this.organDonationPreference == "not-donate" ? 2 : 3
    }

    this.patientService.savePatientExpressionsOfWill(expressionsOfWill).subscribe({
      next: (data) => {
        console.log("expressions-of-will-data", data);
        this.notificationService.showSuccess('Expressions of will saved successfully');

      },
      error: (error) => {
        console.error('Error loading expressions of will information:', error);
        this.error = 'Failed to load expressions of will information. Please try again later.';
      }
    });
  }
} 