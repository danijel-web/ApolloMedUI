import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { VisitNoteComponent } from './components/visit-note/visit-note.component';
import { ImageComponent } from './components/image/image.component';
import { LaboratoryComponent } from './components/laboratory/laboratory.component';

@Component({
  selector: 'app-accordian-table',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslateModule, VisitNoteComponent, ImageComponent, LaboratoryComponent],
  templateUrl: './accordian-table.component.html',
  styleUrls: ['./accordian-table.component.css']
})
export class AccordianTableComponent {
  @Input() data: any[] = [];
  @Input() expandedIndexes: number[] = [];
  @Output() expandedIndexesChange = new EventEmitter<number[]>();
  @Input() currentOpenSidebar: string;
  @Input() isCardiologyFilter: boolean = false;
  
  sortDirection: 'asc' | 'desc' = 'asc';
  screenWidth: number;

  constructor() {
    // console.log("tableData", this.data);
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    console.log('AccordianTableComponent - isCardiologyFilter:', this.isCardiologyFilter);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }



  toggleRow(index: number) {
    const idx = this.expandedIndexes.indexOf(index);
    let newIndexes = [...this.expandedIndexes];
    if (idx > -1) {
      newIndexes.splice(idx, 1);
    } else {
      newIndexes.push(index);
    }
    this.expandedIndexesChange.emit(newIndexes);
  }

  toggleSort() {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  }

  // Helper methods to handle both unified events and legacy appointments
  getDoctorName(row: any): string {
    if ('payload' in row) {
      // Unified event - get doctor name from payload
      const payload = row.payload;
      return payload?.doctorName || payload?.DoctorName || 'Unknown';
    } else {
      // Legacy appointment
      return row.doctorName || 'Unknown';
    }
  }

  getEventType(row: any): string {
    if ('type' in row) {
      // Unified event - map to translation keys
      switch (row.type) {
        case 'VisitNote':
          return 'VISIT_NOTE';
        case 'LabReferral':
        case 'Laboratory':
          return 'LABORATORY_REFERRAL';
        case 'Imaging':
          return 'IMAGING';
        default:
          return row.type.toUpperCase();
      }
    } else {
      // Legacy appointment
      return row.eventType === '1' ? 'VISIT_NOTE' : 
             row.eventType === '2' ? 'IMAGING' : 'LABORATORY_REFERRAL';
    }
  }

  getEventTypeCode(row: any): string {
    if ('type' in row) {
      // Unified event - return the type directly
      return row.type;
    } else {
      // Legacy appointment
      return row.eventType;
    }
  }

  getDepartment(row: any): string {
    if ('payload' in row) {
      // Unified event
      const department = row.payload?.doctorDepartment || row.payload?.DoctorDepartment || row.payload?.specialty || '';
      return department.split(' ').map((part: string, index: number) => 
        index === 0 ? part : part
      ).join(' ');
    } else {
      // Legacy appointment
      return row.doctorDepartment.split(' ').map((part: string, index: number) => 
        index === 0 ? part : part
      ).join(' ');
    }
  }

  getEventDate(row: any): string {
    if ('timestamp' in row) {
      // Unified event
      return row.timestamp.split('T')[0];
    } else if ('payload' in row && row.payload?.appointmentDateTime) {
      // Unified event with appointment date
      return row.payload.appointmentDateTime.split('T')[0];
    } else {
      // Legacy appointment
      return row.appointmentDateTime.split('T')[0];
    }
  }
} 