import { Component, HostListener, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { forkJoin } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-disclusures-consents',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './disclusures-consents.component.html',
  styleUrls: ['./disclusures-consents.component.css']
})
export class DisclusuresConsentsComponent {
  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}
  screenWidth: number;
  error: string | null = null;
  isLoading: boolean = false;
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

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.isLoading = true;
    this.error = null;

    forkJoin({
      disclusures: this.patientService.getPatientDisclusures(this.patient.id),
      consents: this.patientService.getPatientConsents(this.patient.id),
      emailConsents: this.patientService.getPatientEmailConsents(this.patient.id)
    }).subscribe({
      next: ({ disclusures, consents, emailConsents }) => {
        // Disclusures
        this.informedAboutNPDR = disclusures?.informedAboutNPDR;
        this.informedToGuardian = disclusures?.informedToGuardian;
        // Consents
        this.betweenProviders = consents?.betweenProviders;
        this.approvalDate = consents?.approvalDate ? consents?.approvalDate : this.approvalDate;
        this.approvedBy = consents?.approvedBy ? consents?.approvedBy : this.approvedBy;
        this.visibilityOfData = consents?.visibilityOfData;
        // Email Consents
        this.remindersBySms = emailConsents?.remindersBySms;
        this.healthInfoBySms = emailConsents?.healthInfoBySms;
        this.sendingEmails = emailConsents?.sendEmails;
        this.reminderConsentDate = emailConsents?.reminderConsentDate ? emailConsents?.reminderConsentDate : this.reminderConsentDate;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading disclosures/consents/email consents:', error);
        this.error = 'Failed to load disclosures, consents, or email consents. Please try again later.';
        this.isLoading = false;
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