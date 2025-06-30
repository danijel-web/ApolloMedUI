import { Component, Output, EventEmitter, Input, ViewChild } from '@angular/core';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { AppDateTimePickerComponent } from '../../../../shared/components/app-date-time-picker/app-date-time-picker.component';

@Component({
  selector: 'app-laboratory-referral',
  standalone: true,
  templateUrl: './laboratory-referral.component.html',
  styleUrls: ['./laboratory-referral.component.css'],
  imports: [CommonModule, AppInputComponent, AppSelectComponent, FormsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatIconModule, AppDateTimePickerComponent]
})
export class LaboratoryReferralComponent {
  @Input() value: string = '';
  @Input() disabled: boolean = false;
  @Output() closeSidebar = new EventEmitter<void>();  
  choosing_laboratory_test: string = '';
  @ViewChild('datePicker') datePicker!: MatDatepicker<Date>;
  @Output() valueChange = new EventEmitter<string>();
  dateString: string = '';
  @Input() patient: any;


  // New for select and radio
  selectLocation: string[] = ['Outpatient laboratory A', 'Emergency laboratory'];
  selectedLocation: string = '';
  time: string = '';
  series: string = '';
  duration: string = '';
  shipmentType: string = '';
  samplingTime: string = '';
  // dateTime: Date = new Date();
  dateTime: string = '';
  additional_info: string = '';


  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  // Called when input or datepicker changes
  onDateChange(event: any) {
    console.log('Date change:', event);
    let formatted = '';
    if (event instanceof Date && !isNaN(event.getTime())) {
        // From datepicker
        const mm = String(event.getMonth() + 1).padStart(2, '0');
        const dd = String(event.getDate()).padStart(2, '0');
        const yyyy = event.getFullYear();
        formatted = `${mm}/${dd}/${yyyy}`;
    } else if (event && event.target) {
        // From input event
        formatted = event.target.value;
    } else if (typeof event === 'string') {
        // Direct string value
        formatted = event;
    }
    let [dateString, timeString] = this.value.split(' ');
    const newString = `${formatted} ${timeString}`;
    this.valueChange.emit(newString);
    console.log('Picker emits:', newString);
    this.dateString = formatted;
}

onValueChange(val: any) {
  console.log("dateTime:", val);
  const date = new Date(val);
  // if (isNaN(date.getTime())) return ''; // Invalid date

  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  const formatted = `${mm}/${dd}/${yyyy} ${hh}:${min}`;
  this.dateString = formatted.split(' ')[0];
  console.log('Formatted:', formatted);
  this.valueChange.emit(formatted);
}

get stringDateValue(): string {
  return this.dateString;
}

onDateSuffixClick() {
  this.datePicker.open();
}

}
 