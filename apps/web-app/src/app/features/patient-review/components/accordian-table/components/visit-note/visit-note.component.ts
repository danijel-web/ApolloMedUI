import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-visit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './visit-note.component.html',
  styleUrls: ['./visit-note.component.css']
})
export class VisitNoteComponent {
  @Input() row: any;

  // Helper methods to handle both legacy and unified event structures
  getVisitSummary(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.visitSummary || this.row.payload?.VisitSummary || '';
    } else {
      // Legacy appointment
      return this.row.visitSummary || '';
    }
  }

  getDiagnosis(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.diagnosis || this.row.payload?.Diagnosis || '';
    } else {
      // Legacy appointment
      return this.row.diagnosis || '';
    }
  }

  getAssessmentPlan(): string[] {
    let planText = '';
    if ('payload' in this.row) {
      // Unified event - get from payload
      planText = this.row.payload?.assessmentAndPlan || this.row.payload?.AssessmentAndPlan || '';
    } else {
      // Legacy appointment
      planText = this.row.assessmentAndPlan || '';
    }
    
    // Split by newlines or bullets and filter out empty strings
    return planText.split(/[\n\r•\-\*]/).map(item => item.trim()).filter(item => item.length > 0);
  }

  getAdditionalNotes(): string {
    if ('payload' in this.row) {
      // Unified event - get from payload
      return this.row.payload?.additionalNotes || this.row.payload?.AdditionalNotes || '';
    } else {
      // Legacy appointment
      return this.row.additionalNotes || '';
    }
  }
} 