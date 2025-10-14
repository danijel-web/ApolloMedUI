import { Component, Input, OnDestroy, ElementRef, AfterViewInit, NgZone } from '@angular/core';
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
export class ImageComponent implements AfterViewInit, OnDestroy {
  @Input() row: any;

  screenWidth: number = window ? window.innerWidth : 1024;
  private resizeObserver: ResizeObserver | null = null;

  constructor(private elementRef: ElementRef, private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    this.ngZone.runOutsideAngular(() => {
      this.resizeObserver = new ResizeObserver(entries => {
        for (const entry of entries) {
          const width = entry.contentRect.width;
          const newWidth = width > 0 ? width : window.innerWidth;

          // throttle/update only if changed significantly
          this.ngZone.run(() => {
            if (this.screenWidth !== newWidth) {
              this.screenWidth = newWidth;
            }
          });
        }
      });

      const toObserve = this.elementRef.nativeElement.parentElement || this.elementRef.nativeElement;
      this.resizeObserver.observe(toObserve);
    });
  }

  ngOnDestroy(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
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