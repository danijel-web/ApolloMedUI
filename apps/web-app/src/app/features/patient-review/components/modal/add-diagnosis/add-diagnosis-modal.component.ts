import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppDatePickerComponent } from '../../../../../shared/components/app-date-picker/app-date-picker.component';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-add-diagnosis-modal',
  templateUrl: './add-diagnosis-modal.component.html',
  styleUrls: ['./add-diagnosis-modal.component.css'],
  standalone: true,
  imports: [FormsModule, CommonModule, AppInputComponent, AppDatePickerComponent, TranslateModule]
})
export class AddDiagnosisModalComponent {
  @Output() close = new EventEmitter<void>();
  @Output() addDiagnosis = new EventEmitter<{icdText: string, icdCode: string, date: string}>();

  icdText: string = '';
  icdCode: string = '';
  diagnosisDate: string = '';
  showError: boolean = false;

  onClose() {
    this.close.emit();
  }

  onSave() {
    if (!this.icdText || !this.icdCode || !this.diagnosisDate) {
      this.showError = true;
      return;
    }
    this.showError = false;
    this.addDiagnosis.emit({ icdText: this.icdText, icdCode: this.icdCode, date: this.diagnosisDate });
    this.close.emit();
  }

  onCancel() {
    this.close.emit();
  }
} 