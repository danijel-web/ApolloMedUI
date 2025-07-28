import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AddDiagnosisModalComponent } from '../modal/add-diagnosis/add-diagnosis-modal.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-certificate-d',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent, AddDiagnosisModalComponent, TranslateModule],
  templateUrl: './medical-certificate-d.component.html',
  styleUrls: ['./medical-certificate-d.component.css']
})
export class MedicalCertificateDComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();

  showAddDiagnosisModal = false;


 
  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  sortByDate() {
    this.data.diagnoses.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.data.sortAsc ? dateA - dateB : dateB - dateA;
    });
    this.data.sortAsc = !this.data.sortAsc;
  }

  openAddDiagnosisModal() {
    this.showAddDiagnosisModal = true;
  }

  closeAddDiagnosisModal() {
    this.showAddDiagnosisModal = false;
  }

  onAddDiagnosis(newDiagnosis: { icdText: string, icdCode: string, date: string }) {
    this.data.diagnoses = [
      ...this.data.diagnoses,
      {
        icdText: newDiagnosis.icdText,
        icdCode: newDiagnosis.icdCode,
        date: newDiagnosis.date
      }
    ];
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
 } 