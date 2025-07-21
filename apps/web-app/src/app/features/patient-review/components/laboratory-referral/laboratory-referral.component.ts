import { Component, Output, EventEmitter, Input } from '@angular/core';
// import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-laboratory-referral',
  standalone: true,
  templateUrl: './laboratory-referral.component.html',
  styleUrls: ['./laboratory-referral.component.css'],
  imports: [
    CommonModule, 
    // AppInputComponent, 
    AppSelectComponent, 
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatDatepickerModule, 
    MatIconModule, 
    AppDatePickerComponent,
    TranslateModule
  ]
})
export class LaboratoryReferralComponent {
  @Input() value: string = '';
  @Input() disabled: boolean = false;
  @Output() closeSidebar = new EventEmitter<void>();  
  @Output() valueChange = new EventEmitter<string>();
  @Output() openTestOrderModal = new EventEmitter<void>();
  @Input() patient: any;


  laboratoryOptions: string[] = ['requesting unit: P0007 - cardiac outpatient clinic', 'requesting unit: P0007 - cardiac outpatient clinic'];
  selectedLaboratory: string = '';
  selectLocation: string[] = ['Outpatient laboratory A', 'Emergency laboratory'];
  selectedLocation: string = '';
  time: string = '';
  series: string = '';
  duration: string = '';
  shipmentType: string = 'single';
  samplingTime: string = '';
  dateTime: string = '';
  additional_info: string = '';


  onCloseSidebar() {
    this.closeSidebar.emit();
  }


onOpenTestOrderModal() {
  this.openTestOrderModal.emit();
}

}
 