import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppMultiSelectComponent } from '../../../../shared/components/app-multi-select/app-multi-select.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-imaging-referral',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppMultiSelectComponent, TranslateModule],
  templateUrl: './imaging-referral.component.html',
  styleUrls: ['./imaging-referral.component.css']
})
export class ImagingReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  imagingChoice: string[] = ['Requesting unit:P0007 - cardiac outpatient clinic', 'Requesting unit:P0007 - cardiac outpatient clinic'];
  selectedImagingChoice: string = '';
  urgency_study: string = 'urgent';
  selectedRadiological: string = '';
  pregnant: string = 'no';
  text: string = '';
  selectedOptions: string[] = [];
  radiologicalExaminOptions: {title: string, value: string, desc: string}[] = [
    {title: 'Native images', value: 'Native images', desc: ''},
    {title: 'CT images', value: 'CT images', desc: ''},
    {title: 'Analog images', value: 'Analog images', desc: ''},
  ];
  onCloseSidebar() {
    this.closeSidebar.emit();
  }
}