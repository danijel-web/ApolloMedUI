import { Component, Output, EventEmitter, SimpleChanges, OnChanges, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppDatePickerComponent, AppAutocompleteSelectComponent, TranslateModule],
  templateUrl: './create-prescription.component.html',
  styleUrls: ['./create-prescription.component.css']
})
export class CreatePrescriptionComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() saveCreatePrescription = new EventEmitter<any>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();

  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit(this.data);
  }
} 