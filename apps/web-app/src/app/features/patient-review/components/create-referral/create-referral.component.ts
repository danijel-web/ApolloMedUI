import { Component, Output, EventEmitter, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-create-referral',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, TranslateModule],
  templateUrl: './create-referral.component.html',
  styleUrls: ['./create-referral.component.css']
})
export class CreateReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() saveCreateReferral = new EventEmitter<any>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();


  onCloseSidebar() {
    this.closeSidebar.emit();
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

} 