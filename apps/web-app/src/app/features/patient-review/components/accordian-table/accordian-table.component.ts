import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { VisitNoteComponent } from './components/visit-note/visit-note.component';
import { ImageComponent } from './components/image/image.component';
import { LaboratoryComponent } from './components/laboratory/laboratory.component';
import { BreakpointObserver } from '@angular/cdk/layout';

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
  private breakpointObserver = inject(BreakpointObserver);
  
  // Track viewport state using Angular CDK instead of manual screenWidth
  isSmallViewport = false;
  isMediumViewport = false;
  isLargeViewport = false;
  isMidRangeViewport = false; // For Last Visit column special case (683-1044px)

  constructor() {
    // console.log("tableData", this.data);
  }

  ngOnInit(): void {
    console.log('AccordianTableComponent - isCardiologyFilter:', this.isCardiologyFilter);
    
    // Use Angular CDK BreakpointObserver instead of manual window.innerWidth tracking
    this.breakpointObserver.observe([
      '(max-width: 550px)',
      '(min-width: 551px) and (max-width: 682px)',
      '(min-width: 683px) and (max-width: 879px)',
      '(min-width: 880px) and (max-width: 969px)',
      '(min-width: 970px) and (max-width: 1044px)',
      '(min-width: 1045px) and (max-width: 1164px)',
      '(min-width: 1165px)'
    ]).subscribe(result => {
      // Update viewport flags for different responsive scenarios
      this.isSmallViewport = result.breakpoints['(max-width: 550px)'];
      
      // For department column: >= 880px when sidebar open
      this.isMediumViewport = result.breakpoints['(min-width: 551px) and (max-width: 682px)'] ||
                               result.breakpoints['(min-width: 683px) and (max-width: 879px)'] ||
                               result.breakpoints['(min-width: 880px) and (max-width: 969px)'];
      
      // For last visit column: > 1165px OR (683px - 1044px range)
      this.isLargeViewport = result.breakpoints['(min-width: 970px) and (max-width: 1044px)'] ||
                              result.breakpoints['(min-width: 1045px) and (max-width: 1164px)'] ||
                              result.breakpoints['(min-width: 1165px)'];
      
      // Store mid-range flag for last visit column special case
      this.isMidRangeViewport = result.breakpoints['(min-width: 683px) and (max-width: 1044px)'];
    });
  }

  // Computed properties for column visibility based on sidebar state + viewport
  // RETAINED: This logic depends on currentOpenSidebar (user interaction state) combined with viewport breakpoints
  // Cannot be purely replaced with Tailwind responsive classes since it's conditional on sidebar state
  get showDepartmentColumn(): boolean {
    if (this.currentOpenSidebar == null) {
      // Sidebar closed: show on viewports > 550px
      return !this.isSmallViewport;
    } else {
      // Sidebar open: show on viewports >= 880px
      return this.isMediumViewport || this.isLargeViewport;
    }
  }

  get showLastVisitColumn(): boolean {
    if (this.currentOpenSidebar == null) {
      // Sidebar closed: show on large screens (>1165px) OR mid-range (683-1044px)
      // Original: (screenWidth > 1165 || (screenWidth < 1045 && screenWidth > 682))
      return this.isLargeViewport || this.isMidRangeViewport;
    } else {
      // Sidebar open: show on viewports >= 970px
      return this.isLargeViewport;
    }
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