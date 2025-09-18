import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppMultiSelectComponent } from '../../../../shared/components/app-multi-select/app-multi-select.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
import { ImagingService } from '../../../../services/api/imaging.service';
import { ImagingViewModel, CreateImagingRequest } from '@shared/models/imaging.model';
@Component({
  selector: 'app-imaging-referral',
  standalone: true,
  imports: [CommonModule, FormsModule, AppSelectComponent, AppMultiSelectComponent, TranslateModule],
  templateUrl: './imaging-referral.component.html',
  styleUrls: ['./imaging-referral.component.css']
})
export class ImagingReferralComponent implements OnInit {
  @Output() closeSidebar = new EventEmitter<void>();
  @Input() patient: any;
  @Input() appointmentId: string = '';
  @Input() data: ImagingViewModel = {
    patientId: '',
    urgency: 'normal',
    examination: '',
    imagingReferralOptions: [],
    radiologicalExaminationOptions: [],
    radiologicalExamination: [],
    imagingReferral: '',
    urgencyExamination: 'normal',
    isThePatientPregnant: 'no',
    text: ''
  };
  @Output() dataChange = new EventEmitter<ImagingViewModel>();

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService,
    private imagingService: ImagingService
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
    // Validate required fields
    this.imagingReferralError = !this.data.imagingReferral || this.data.imagingReferral === '';
    this.radiologicalExaminationError = !this.data.radiologicalExamination || this.data.radiologicalExamination.length === 0;
    this.textError = !this.data.text || this.data.text.trim() === '';
    
    if (this.imagingReferralError || this.radiologicalExaminationError || this.textError) {
      return;
    }

    // Create the imaging referral
    this.createImagingReferral();
  }

  private createImagingReferral() {
    // Convert frontend data to backend format
    const imagingRequest: CreateImagingRequest = {
      patientId: this.data.patientId,
      appointmentId: this.data.appointmentId,
      unit: this.data.imagingReferral,
      urgency: this.data.urgencyExamination || 'normal',
      examination: this.data.radiologicalExamination ? this.data.radiologicalExamination.join(', ') : '',
      isPregnant: this.data.isThePatientPregnant === 'yes' ? true : false,
      notes: this.data.text
    };

    this.imagingService.createImaging(imagingRequest).subscribe({
      next: (response) => {
        console.log('Imaging referral created successfully:', response);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error creating imaging referral:', error);
        this.showErrorMessage();
      }
    });
  }

  private loadExistingImaging() {
    if (!this.appointmentId) return;

    this.imagingService.getImagingByAppointment(this.appointmentId).subscribe({
      next: (imaging) => {
        if (imaging && imaging.length > 0) {
          // Load the first imaging or merge data
          const existingImaging = imaging[0];
          this.data = {
            ...this.data,
            ...existingImaging,
            imagingReferral: existingImaging.unit || '',
            urgencyExamination: existingImaging.urgency || 'normal',
            radiologicalExamination: existingImaging.examination ? existingImaging.examination.split(', ') : [],
            isThePatientPregnant: existingImaging.isPregnant ? 'yes' : 'no',
            text: existingImaging.notes || ''
          };
          this.dataChange.emit(this.data);
        }
      },
      error: (error) => {
        console.error('Error loading existing imaging:', error);
      }
    });
  }

  private showErrorMessage() {
    const message = this.translationService['translate'].instant('ERROR_SAVING_DATA');
    const title = this.translationService['translate'].instant('ERROR');
    this.toastr.error(message, title, {
      timeOut: 3000,
      positionClass: 'toast-top-right',
      progressBar: true,
      closeButton: true
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    
    // Initialize data with patient ID if available
    if (this.patient?.id) {
      this.data.patientId = this.patient.id;
    }
    
    // Set appointment ID if provided
    if (this.appointmentId) {
      this.data.appointmentId = this.appointmentId;
    }
    
    // Initialize default options if not provided
    if (!this.data.imagingReferralOptions) {
      this.data.imagingReferralOptions = [
        'Cardiology Unit',
        'Neurology Unit', 
        'Orthopedics Unit',
        'Radiology Unit'
      ];
    }
    
    if (!this.data.radiologicalExaminationOptions) {
      this.data.radiologicalExaminationOptions = [
        { title: 'X-Ray', value: 'xray', desc: 'Standard X-Ray examination' },
        { title: 'CT Scan', value: 'ct', desc: 'Computed Tomography' },
        { title: 'MRI', value: 'mri', desc: 'Magnetic Resonance Imaging' },
        { title: 'Ultrasound', value: 'ultrasound', desc: 'Ultrasound examination' }
      ];
    }
    
    // Load existing imaging referrals if appointment ID is provided
    if (this.appointmentId) {
      this.loadExistingImaging();
    }
  }
}