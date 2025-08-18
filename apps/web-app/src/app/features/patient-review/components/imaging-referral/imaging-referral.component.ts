import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppMultiSelectComponent } from '../../../../shared/components/app-multi-select/app-multi-select.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-imaging-referral',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppMultiSelectComponent, TranslateModule],
  templateUrl: './imaging-referral.component.html',
  styleUrls: ['./imaging-referral.component.css']
})
export class ImagingReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  imagingReferralError = false;
  radiologicalExaminationError = false;
  textError = false;

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
  
  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onSaveClick() {
    this.imagingReferralError = !this.data.imagingReferral || this.data.imagingReferral === '';
    this.radiologicalExaminationError = !this.data.radiologicalExamination || this.data.radiologicalExamination.length === 0;
    this.textError = !this.data.text || this.data.text.trim() === '';
    if (this.imagingReferralError || this.radiologicalExaminationError || this.textError) {
      return;
    }
    console.log("save action go")
  }

}