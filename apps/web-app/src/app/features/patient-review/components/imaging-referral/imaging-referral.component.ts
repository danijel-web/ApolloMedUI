import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppMultiSelectComponent } from '../../../../shared/components/app-multi-select/app-multi-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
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

  constructor(
    private toastr: ToastrService
  ) {}

  imagingReferralError = false;
  radiologicalExaminationError = false;
  textError = false;
  screenWidth: number;

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }
  
  onCloseSidebar() {
    this.closeSidebar.emit();
    this.showWarningMessage();

  }

  private showSuccessMessage() {
    this.toastr.success('Data saved successfully!', 'Success', {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }
  
  private showWarningMessage() {
    this.toastr.warning('Close with unsaved data!', 'Error', {
      timeOut: 5000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  onSaveClick() {
    this.imagingReferralError = !this.data.imagingReferral || this.data.imagingReferral === '';
    this.radiologicalExaminationError = !this.data.radiologicalExamination || this.data.radiologicalExamination.length === 0;
    this.textError = !this.data.text || this.data.text.trim() === '';
    if (this.imagingReferralError || this.radiologicalExaminationError || this.textError) {
      return;
    }
    console.log("save action go")
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }
}