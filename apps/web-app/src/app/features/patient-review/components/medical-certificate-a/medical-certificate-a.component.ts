import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-certificate-a',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppDatePickerComponent, AppInputComponent, TranslateModule],
  templateUrl: './medical-certificate-a.component.html',
  styleUrls: ['./medical-certificate-a.component.css'],
})
export class MedicalCertificateAComponent {
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Output() closeSidebar = new EventEmitter<void>();

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

}
 