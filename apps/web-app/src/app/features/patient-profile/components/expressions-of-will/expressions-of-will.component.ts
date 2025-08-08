import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
@Component({
  selector: 'app-expressions-of-will',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent],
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

  ngOnInit(): void {
    this.patientService.getPatientExpressionsOfWill(this.patient.id).subscribe({
      next: (data) => {
        this.livingWillText = data.data?.livingWillText;
        this.organDonationPreference = data.data?.organDonationPreference == 1 ? "not-expressed" : data.data?.organDonationPreference == 2 ? "not-donate" : "donate";;
      },
      error: (error) => {
        console.error('Error loading expressions of will information:', error);
        this.error = 'Failed to load expressions of will information. Please try again later.';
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