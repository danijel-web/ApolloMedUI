import { Component, Input, Output, EventEmitter, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { VisitNoteComponent } from '../accordian-table/components/visit-note/visit-note.component';
import { ImageComponent } from '../accordian-table/components/image/image.component';
import { LaboratoryComponent } from '../accordian-table/components/laboratory/laboratory.component';

@Component({
  selector: 'app-event-card-list',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    TranslateModule,
    VisitNoteComponent,
    ImageComponent,
    LaboratoryComponent
  ],
  template: `
    <div class="event-card-list">
      <div *ngFor="let event of events; let i = index" 
           class="event-card bg-white rounded-lg border border-gray-200 p-4 mb-3 cursor-pointer hover:shadow-md transition-shadow"
           (click)="toggleEvent(i)">
        
        <div class="flex justify-between items-start">
          <!-- Left Column: Doctor Name and Event Type -->
          <div class="flex-1 pr-4">
            <div class="text-sm font-medium text-gray-900 mb-1">
              {{ getDoctorName(event) }}
            </div>
            <div class="text-sm text-gray-600">
              {{ getEventType(event) | translate }}
            </div>
          </div>
          
          <!-- Right Column: Date and Department -->
          <div class="flex-1 pr-4">
            <div class="text-sm font-medium text-gray-900 mb-1">
              {{ getEventDate(event) }}
            </div>
            <div class="text-sm text-gray-600">
              {{ getDepartment(event) }}
            </div>
          </div>
          
          <!-- Expand/Collapse Icon -->
          <div class="flex-shrink-0">
            <mat-icon class="text-gray-500 transition-transform duration-200"
                      [class.rotate-180]="expandedIndexes.includes(i)">
              expand_more
            </mat-icon>
          </div>
        </div>
        
        <!-- Expanded Content -->
        <div *ngIf="expandedIndexes.includes(i)" class="mt-4 pt-4 border-t border-gray-200">
          <ng-container [ngSwitch]="getEventTypeCode(event)">
            <app-visit-note *ngSwitchCase="'1'" [row]="event"></app-visit-note>
            <app-visit-note *ngSwitchCase="'VisitNote'" [row]="event"></app-visit-note>
            <app-image *ngSwitchCase="'2'" [row]="event"></app-image>
            <app-image *ngSwitchCase="'Imaging'" [row]="event"></app-image>
            <app-laboratory *ngSwitchCase="'3'" [row]="event" [isCardiologyFilter]="isCardiologyFilter"></app-laboratory>
            <app-laboratory *ngSwitchCase="'LabReferral'" [row]="event" [isCardiologyFilter]="isCardiologyFilter"></app-laboratory>
            <app-laboratory *ngSwitchCase="'Laboratory'" [row]="event" [isCardiologyFilter]="isCardiologyFilter"></app-laboratory>
          </ng-container>
        </div>
      </div>
      
      <!-- No Events Message -->
      <div *ngIf="events.length === 0" class="text-center py-8 text-gray-500">
        {{ 'NO_EVENTS_FOUND' | translate }}
      </div>
    </div>
  `,
  styles: [`
    .event-card-list {
      padding: 0;
    }
    
    .event-card {
      background: white;
      border-radius: 8px;
      border: 1px solid #e5e7eb;
      padding: 16px;
      margin-bottom: 12px;
      cursor: pointer;
      transition: box-shadow 0.2s ease;
    }
    
    .event-card:hover {
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
  `]
})
export class EventCardListComponent implements OnInit, OnChanges {
  @Input() events: any[] = [];
  @Input() expandedIndexes: number[] = [];
  @Input() isCardiologyFilter: boolean = false;
  @Output() expandedIndexesChange = new EventEmitter<number[]>();

  ngOnInit() {
    console.log('EventCardListComponent - isCardiologyFilter:', this.isCardiologyFilter);
  }

  ngOnChanges() {
    console.log('EventCardListComponent - ngOnChanges - isCardiologyFilter:', this.isCardiologyFilter);
  }

  toggleEvent(index: number) {
    const currentIndexes = [...this.expandedIndexes];
    const existingIndex = currentIndexes.indexOf(index);
    
    if (existingIndex > -1) {
      // Remove from expanded list
      currentIndexes.splice(existingIndex, 1);
    } else {
      // Add to expanded list
      currentIndexes.push(index);
    }
    
    this.expandedIndexesChange.emit(currentIndexes);
  }

  getDoctorName(event: any): string {
    if ('doctorName' in event) {
      return event.doctorName || 'Unknown Doctor';
    } else if ('payload' in event && event.payload) {
      return (event.payload as any)?.doctorName || 'Unknown Doctor';
    }
    return 'Unknown Doctor';
  }

  getEventType(event: any): string {
    if ('eventType' in event) {
      const eventType = event.eventType;
      if (eventType === '1') return 'VISIT_NOTE';
      if (eventType === '2') return 'IMAGING';
      if (eventType === '3') return 'LABORATORY_REFERRAL';
      return eventType;
    } else if ('type' in event) {
      return event.type;
    }
    return 'UNKNOWN_EVENT';
  }

  getEventDate(event: any): string {
    if ('appointmentDateTime' in event) {
      return event.appointmentDateTime.split('T')[0];
    } else if ('timestamp' in event) {
      return new Date(event.timestamp).toLocaleDateString('en-US');
    }
    return 'Unknown Date';
  }

  getDepartment(event: any): string {
    if ('doctorDepartment' in event) {
      return event.doctorDepartment || 'Unknown Department';
    } else if ('payload' in event && event.payload) {
      return (event.payload as any)?.doctorDepartment || 'Unknown Department';
    }
    return 'Unknown Department';
  }

  getEventTypeCode(event: any): string {
    if ('eventType' in event) {
      return event.eventType;
    } else if ('type' in event) {
      return event.type;
    }
    return 'unknown';
  }
}
