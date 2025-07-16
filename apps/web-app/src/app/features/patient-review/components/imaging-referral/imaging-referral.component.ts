import { Component, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';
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

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
  
  onCloseSidebar() {
    this.closeSidebar.emit();
  }

}