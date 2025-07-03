import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-examination-treatment-certificate-kela',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppInputComponent],
  templateUrl: './examination-treatment-certificate-kela.component.html',
  styleUrls: ['./examination-treatment-certificate-kela.component.css']
})
export class ExaminationTreatmentCertificateKelaComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  patientName: string = '';
  personalId: string = '';
  issue: string = '';

  fiveData = [
    { col1: '', col2: '', col3: '', col4: '', col5: '' },
    { col1: '', col2: '', col3: '', col4: '', col5: '' },
    { col1: '', col2: '', col3: '', col4: '', col5: '' },
    { col1: '', col2: '', col3: '', col4: '', col5: '' },
    { col1: '', col2: '', col3: '', col4: '', col5: '' },
  ];

  examiningUnitName: string = '';
  totalCosts: string = '';
  totalCompensations: string = '';
  deductibleShare: string = '';
  signature: string = '';
  placeAndTime: string = '';
  doctorOrDentistOffice: string = '';
  doctorOffice: string = '';

  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 