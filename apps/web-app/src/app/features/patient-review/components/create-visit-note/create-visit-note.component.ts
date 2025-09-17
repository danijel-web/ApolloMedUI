import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
@Component({
  selector: 'app-create-visit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, AppInputComponent, TranslateModule],
  templateUrl: './create-visit-note.component.html',
  styleUrls: ['./create-visit-note.component.css']
})
export class CreateVisitNoteComponent {
  
  @Input() patient: any;
  @Output() closeSidebar = new EventEmitter<void>();
  @Output() openAddMedicineModal = new EventEmitter<void>();
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  screenWidth: number;

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  // For check icon toggling on action buttons
  takeSourceChecked: boolean = false;
  takeCertificateChecked: boolean = false;

  // Error state for required fields
  reasonForVisitError: boolean = false;
  medicalHistoryError: boolean = false;
  currentStatusError: boolean = false;
  planError: boolean = false;
  proceduresError: boolean = false;
  diagnosisError: boolean = false;


  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  toggleTakeSource() {
    this.takeSourceChecked = !this.takeSourceChecked;
  }

  toggleTakeCertificate() {
    this.takeCertificateChecked = !this.takeCertificateChecked;
  }

  // Add medicine modal event
  onAddMedicineClick() {
    this.openAddMedicineModal.emit();
  }

  // When any field changes, emit the new data:
  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  private showSuccessMessage() {
    const message = this.translationService['translate'].instant('DATA_SAVED_SUCCESSFULLY!');
    const title = this.translationService['translate'].instant('SUCCESS');
    this.toastr.success(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  private showWarningMessage() {
    const message = this.translationService['translate'].instant('CLOSE_WITH_UNSAVED_DATA!');
    const title = this.translationService['translate'].instant('WARNING');
    this.toastr.warning(message, title, {
      timeOut: 5000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  onSaveClick() {
    this.reasonForVisitError = !this.data.reasonForVisit || this.data.reasonForVisit.trim() === '';
    this.medicalHistoryError = !this.data.medicalHistory || this.data.medicalHistory.trim() === '';
    this.currentStatusError = !this.data.currentStatus || this.data.currentStatus.trim() === '';
    this.planError = !this.data.plan || this.data.plan.trim() === '';
    this.proceduresError = !this.data.procedures || this.data.procedures.trim() === '';
    this.diagnosisError = !this.data.diagnosis || this.data.diagnosis.trim() === '';
    // Optionally, prevent save if any error
    if (this.reasonForVisitError || this.medicalHistoryError || this.currentStatusError || this.planError || this.proceduresError || this.diagnosisError) {
      return;
    }
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }
} 