import { Component, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from '../../../../../../shared/components/progress-bar/progress-bar.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [CommonModule, ProgressBarComponent, TranslateModule],
  templateUrl: './laboratory.component.html',
  styleUrls: ['./laboratory.component.css']
})
export class LaboratoryComponent implements OnInit {
  @Input() row: any;
  @Input() isCardiologyFilter: boolean = false;
  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    console.log('LaboratoryComponent - isCardiologyFilter:', this.isCardiologyFilter);
  }

  // Helper methods to handle both legacy and unified event structures
  getTestResults(): any[] {
    if ('payload' in this.row) {
      // Unified event - get from payload
      // For lab referrals, we might have a single test result or multiple
      const payload = this.row.payload;
      
      // If it's a single test result, wrap it in an array
      if (payload?.testName) {
        return [{
          test: payload.testName || payload.TestName || '',
          date: payload.testDate || payload.TestDate || payload.createdAt || '',
          result: payload.result || payload.Result || '',
          referenceValue: payload.referenceValue || payload.ReferenceValue || '',
          unit: payload.unit || payload.Unit || '',
          percent: this.calculateProgress(payload.result, payload.referenceValue)
        }];
      }
      
      // If it's an array of test results
      return payload?.testResults || payload?.TestResults || [];
    } else {
      // Legacy appointment
      return this.row.testResults || [];
    }
  }

  private calculateProgress(result: string, referenceValue: string): number {
    if (!result || !referenceValue) return 50; // Default to middle if no data
    
    const resultNum = parseFloat(result);
    if (isNaN(resultNum)) return 50;
    
    // Parse reference range (e.g., "4-9" or "130-160")
    const range = referenceValue.split('-').map(val => parseFloat(val.trim()));
    if (range.length !== 2 || isNaN(range[0]) || isNaN(range[1])) return 50;
    
    const [min, max] = range;
    const percentage = ((resultNum - min) / (max - min)) * 100;
    
    // Clamp between 0 and 100
    return Math.max(0, Math.min(100, percentage));
  }

  // Debug method to check if Cardiology filter is active
  isCardiologyFilterActive(): boolean {
    console.log('LaboratoryComponent - Checking isCardiologyFilter:', this.isCardiologyFilter);
    return this.isCardiologyFilter;
  }
} 