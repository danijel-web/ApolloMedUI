import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppMultiSelectComponent } from '../../../../shared/components/app-multi-select/app-multi-select.component';

@Component({
  selector: 'app-image-referral',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppMultiSelectComponent],
  templateUrl: './image-referral.component.html',
  styleUrls: ['./image-referral.component.css']
})
export class ImageReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  imagingChoice: string[] = ['Requesting unit:P0007 - cardiac outpatient clinic', 'Requesting unit:P0007 - cardiac outpatient clinic'];
  selectedImagingChoice: string = '';
  urgency_study: string = '';
  selectedRadiological: string = '';
  pregnant: string = '';
  text: string = '';
  selectedOptions: string[] = [];
  radiologicalExaminOptions: {label: string, value: string}[] = [
    {label: 'Native images', value: 'Native images'},
    {label: 'CT images', value: 'CT images'},
    {label: 'Analog images', value: 'Analog images'},
  ];
  onCloseSidebar() {
    this.closeSidebar.emit();
  }
}