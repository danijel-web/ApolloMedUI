import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-other-info',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, MatProgressSpinnerModule, TranslateModule],
  templateUrl: './other-info.component.html',
  styleUrls: ['./other-info.component.css']
})
export class OtherInfoComponent {
  @Input() patient: any;
  additionalNotes: string = '';
  needsSpecialArrangements: boolean = false;
  specialArrangementsDetails: string = '';
  needsCompanion: boolean = false;
  needsWheelchairOrAccessAid: boolean = false;

  error: string | null = null;
  isLoading: boolean = false;

  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientOtherInfo(this.patient.id).subscribe({
      next: (data) => {
        console.log("other-info-data", data);
        this.additionalNotes = data.data[0]?.additionalNotes;
        this.needsSpecialArrangements = data.data[0]?.needsSpecialArrangements;
        this.specialArrangementsDetails = data.data[0]?.specialArrangementsDetails;
        this.needsCompanion = data.data[0]?.needsCompanion;
        this.needsWheelchairOrAccessAid = data.data[0]?.needsWheelchairOrAccessAid;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading prescription-related restrictions information:', error);
        this.error = 'Failed to load prescription-related restrictions information. Please try again later.';
        this.isLoading = false;
      }
    });
  }
  
  save() {
    let otherInfo = {
      patientId: this.patient.id,
      additionalNotes: this.additionalNotes,
      needsSpecialArrangements: this.needsSpecialArrangements,
      specialArrangementsDetails: this.specialArrangementsDetails,
      needsCompanion: this.needsCompanion,
      needsWheelchairOrAccessAid: this.needsWheelchairOrAccessAid,
      lastUpdated: new Date().toISOString()
    }

    this.patientService.savePatientOtherInfo(otherInfo).subscribe({
      next: (data) => {
        console.log("other-info-data", data);
        this.notificationService.showSuccess('Other information saved successfully');

      },
      error: (error) => {
        console.error('Error loading other information:', error);
        this.error = 'Failed to load other information. Please try again later.';
      }
    });
  }
} 