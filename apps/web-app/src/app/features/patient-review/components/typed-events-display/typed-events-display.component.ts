import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { TypedPatientEvent, VisitNoteEvent, LabReferralEvent, ImagingEvent } from '../../../../services/patient/patient.service';

@Component({
  selector: 'app-typed-events-display',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule
  ],
  template: `
    <div class="typed-events-container">
      <h3>Typed Events Display</h3>
      
      <!-- Visit Notes Section -->
      <div class="event-section" *ngIf="visitNoteEvents.length > 0">
        <h4>Visit Notes ({{ visitNoteEvents.length }})</h4>
        <mat-card *ngFor="let event of visitNoteEvents" class="event-card">
          <mat-card-header>
            <mat-card-title>{{ event.title }}</mat-card-title>
            <mat-card-subtitle>{{ event.timestamp | date:'medium' }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="event-details">
              <p><strong>Doctor:</strong> {{ event.payload.doctorName || 'Unknown' }}</p>
              <p><strong>Department:</strong> {{ event.payload.doctorDepartment || 'Unknown' }}</p>
              <p><strong>Diagnosis:</strong> {{ event.payload.diagnosis }}</p>
              <p><strong>Visit Summary:</strong> {{ event.payload.visitSummary }}</p>
              <p><strong>Assessment & Plan:</strong> {{ event.payload.assessmentAndPlan }}</p>
              <p><strong>Medical History:</strong> {{ event.payload.medicalHistory }}</p>
              <mat-chip-list>
                <mat-chip>Visit Note</mat-chip>
                <mat-chip *ngIf="event.payload.icd">ICD: {{ event.payload.icd }}</mat-chip>
              </mat-chip-list>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Lab Referrals Section -->
      <div class="event-section" *ngIf="labReferralEvents.length > 0">
        <h4>Lab Referrals ({{ labReferralEvents.length }})</h4>
        <mat-card *ngFor="let event of labReferralEvents" class="event-card">
          <mat-card-header>
            <mat-card-title>{{ event.title }}</mat-card-title>
            <mat-card-subtitle>{{ event.timestamp | date:'medium' }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="event-details">
              <p><strong>Doctor:</strong> {{ event.payload.doctorName || 'Unknown' }}</p>
              <p><strong>Department:</strong> {{ event.payload.doctorDepartment || 'Unknown' }}</p>
              <p><strong>Test Name:</strong> {{ event.payload.testName }}</p>
              <p><strong>Result:</strong> {{ event.payload.result }}</p>
              <p><strong>Reference Value:</strong> {{ event.payload.referenceValue }}</p>
              <p><strong>Unit:</strong> {{ event.payload.unit }}</p>
              <p><strong>Status:</strong> {{ event.payload.status }}</p>
              <p><strong>Notes:</strong> {{ event.payload.notes }}</p>
              <mat-chip-list>
                <mat-chip>Lab Referral</mat-chip>
                <mat-chip [color]="event.payload.status === 'Completed' ? 'accent' : 'primary'">
                  {{ event.payload.status }}
                </mat-chip>
              </mat-chip-list>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Imaging Results Section -->
      <div class="event-section" *ngIf="imagingEvents.length > 0">
        <h4>Imaging Results ({{ imagingEvents.length }})</h4>
        <mat-card *ngFor="let event of imagingEvents" class="event-card">
          <mat-card-header>
            <mat-card-title>{{ event.title }}</mat-card-title>
            <mat-card-subtitle>{{ event.timestamp | date:'medium' }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="event-details">
              <p><strong>Doctor:</strong> {{ event.payload.doctorName || 'Unknown' }}</p>
              <p><strong>Department:</strong> {{ event.payload.doctorDepartment || 'Unknown' }}</p>
              <p><strong>Examination:</strong> {{ event.payload.examinationName }}</p>
              <p><strong>Radiologist:</strong> {{ event.payload.radiologist }}</p>
              <p><strong>Findings:</strong> {{ event.payload.findings }}</p>
              <p><strong>Impression:</strong> {{ event.payload.impression }}</p>
              <p><strong>Status:</strong> {{ event.payload.status }}</p>
              <p><strong>Notes:</strong> {{ event.payload.notes }}</p>
              <mat-chip-list>
                <mat-chip>Imaging</mat-chip>
                <mat-chip [color]="event.payload.status === 'Completed' ? 'accent' : 'primary'">
                  {{ event.payload.status }}
                </mat-chip>
              </mat-chip-list>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- No Events Message -->
      <div class="no-events" *ngIf="allEvents.length === 0">
        <p>No events found for this patient.</p>
      </div>
    </div>
  `,
  styles: [`
    .typed-events-container {
      padding: 16px;
    }

    .event-section {
      margin-bottom: 24px;
    }

    .event-section h4 {
      margin-bottom: 16px;
      color: #1976d2;
      border-bottom: 2px solid #e3f2fd;
      padding-bottom: 8px;
    }

    .event-card {
      margin-bottom: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .event-details p {
      margin: 8px 0;
    }

    .event-details strong {
      color: #424242;
    }

    .no-events {
      text-align: center;
      padding: 32px;
      color: #666;
    }

    mat-chip-list {
      margin-top: 16px;
    }
  `]
})
export class TypedEventsDisplayComponent implements OnInit {
  @Input() allEvents: TypedPatientEvent[] = [];

  visitNoteEvents: VisitNoteEvent[] = [];
  labReferralEvents: LabReferralEvent[] = [];
  imagingEvents: ImagingEvent[] = [];

  ngOnInit() {
    this.categorizeEvents();
  }

  ngOnChanges() {
    this.categorizeEvents();
  }

  private categorizeEvents() {
    this.visitNoteEvents = this.allEvents
      .filter(event => event.type === 'VisitNote')
      .map(event => event as VisitNoteEvent);

    this.labReferralEvents = this.allEvents
      .filter(event => event.type === 'LabReferral')
      .map(event => event as LabReferralEvent);

    this.imagingEvents = this.allEvents
      .filter(event => event.type === 'Imaging')
      .map(event => event as ImagingEvent);
  }
}

