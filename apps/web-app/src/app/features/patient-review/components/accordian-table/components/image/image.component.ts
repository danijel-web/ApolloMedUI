import { Component, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslateModule],
  templateUrl: './image.component.html',
  styleUrls: ['./image.component.css']
})
export class ImageComponent implements OnInit {
  @Input() row: any;

  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  // Helper methods to handle both legacy and unified event structures
  getReferral(): any {
    if ('payload' in this.row) {
      // Unified event - get from payload
      const payload = this.row.payload;
      return {
        date: payload.examinationDate || payload.ExaminationDate || payload.createdAt || '',
        examination: payload.examinationName || payload.ExaminationName || '',
        priority: payload.priority || payload.Priority || 'Normal'
      };
    } else {
      // Legacy appointment
      return this.row.referral || {};
    }
  }

  getStatement(): any {
    if ('payload' in this.row) {
      // Unified event - get from payload
      const payload = this.row.payload;
      return {
        radiologist: payload.radiologist || payload.Radiologist || '',
        date: payload.examinationDate || payload.ExaminationDate || payload.createdAt || '',
        summary: payload.findings || payload.Findings || payload.impression || payload.Impression || ''
      };
    } else {
      // Legacy appointment
      return this.row.statement || {};
    }
  }

  getFindings(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.findings || this.row.payload?.Findings || '';
    } else {
      // Legacy appointment
      return this.row.findings || '';
    }
  }

  getImpression(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.impression || this.row.payload?.Impression || '';
    } else {
      // Legacy appointment
      return this.row.impression || '';
    }
  }

  getImageName(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.examinationName || this.row.payload?.ExaminationName || '';
    } else {
      // Legacy appointment
      return this.row.imageName || '';
    }
  }
} 