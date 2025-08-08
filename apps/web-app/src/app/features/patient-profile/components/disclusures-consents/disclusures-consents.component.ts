import { Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { forkJoin } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-disclusures-consents',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './disclusures-consents.component.html',
  styleUrls: ['./disclusures-consents.component.css']
})
export class DisclusuresConsentsComponent {
  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  error: string | null = null;

  @Input() patient: any;
  informedAboutNPDR: boolean = false;
  informedToGuardian: boolean = false;

  betweenProviders: boolean = false;
  approvalDate: string = "2024-10-26 10:00:00";
  approvedBy: string = 'Marja Lehtonen';
  visibilityOfData: boolean = false;

  remindersBySms: boolean = false;
  healthInfoBySms: boolean = false;
  sendingEmails: boolean = false;
  reminderConsentDate: string = "2017-09-01 10:00:00";

  ngOnInit(): void {
    this.patientService.getPatientDisclusures(this.patient.id).subscribe({
      next: (data) => {
        console.log("disclusures-data", data);
        this.informedAboutNPDR = data.informedAboutNPDR;
        this.informedToGuardian = data.informedToGuardian;
      },
      error: (error) => {
        console.error('Error loading disclusures information:', error);
        this.error = 'Failed to load disclusures information. Please try again later.';
      }
    });

    this.patientService.getPatientConsents(this.patient.id).subscribe({
      next: (data) => {
        console.log("consents-data", data);
        this.betweenProviders = data.betweenProviders;
        this.approvalDate = data.approvalDate;
        this.approvedBy = data.approvedBy;
        this.visibilityOfData = data.visibilityOfData;
      },
      error: (error) => {
        console.error('Error loading consents information:', error);
        this.error = 'Failed to load consents information. Please try again later.';
      }
    });

    this.patientService.getPatientEmailConsents(this.patient.id).subscribe({
      next: (data) => {
        console.log("email-consents-data", data);
        this.remindersBySms = data.remindersBySms;
        this.healthInfoBySms = data.healthInfoBySms;
        this.sendingEmails = data.sendEmails;
        this.reminderConsentDate = data.reminderConsentDate;
      },
      error: (error) => {
        console.error('Error loading email consents information:', error);
        this.error = 'Failed to load email consents information. Please try again later.';
      }
    });
  }

  get formattedApprovalDate(): string {
    if (!this.approvalDate) return '';
    const datePart = this.approvalDate.split(/[ T]/)[0];
    return datePart.replace(/-/g, '.');
  }

  get formattedReminderConsentDate(): string {
    if (!this.reminderConsentDate) return '';
    const datePart = this.reminderConsentDate.split(/[ T]/)[0];
    return datePart.replace(/-/g, '.');
  }

  save() {
    let disclusures = {
      patientId: this.patient.id,
      informedAboutNPDR: this.informedAboutNPDR,
      informedToGuardian: this.informedToGuardian,
    }

    let consents = {
      patientId: this.patient.id,
      betweenProviders: this.betweenProviders,
      approvalDate: this.approvalDate.replace(' ', 'T'),
      approvedBy: this.approvedBy,
      visibilityOfData: this.visibilityOfData
    }

    let emailConsents = {
      patientId: this.patient.id,
      remindersBySms: this.remindersBySms,
      healthInfoBySms: this.healthInfoBySms,
      sendEmails: this.sendingEmails,
      reminderConsentDate: this.reminderConsentDate.replace(' ', 'T')
    }

    forkJoin([
      this.patientService.savePatientDisclusures(disclusures),
      this.patientService.savePatientConsents(consents),
      this.patientService.savePatientEmailConsents(emailConsents)
    ]).subscribe({
      next: ([disclusuresResult, consentsResult, emailConsentsResult]) => {
        this.notificationService.showSuccess('Disclosures, Consents and SMS/Email Consents saved successfully');
      },
      error: (error) => {
        console.error('Error saving Disclosures, Consents or SMS/Email Consents:', error);
        this.error = 'Failed to save Disclosures, Consents or SMS/Email Consents. Please try again later.';
      }
    });
  }
  
} 