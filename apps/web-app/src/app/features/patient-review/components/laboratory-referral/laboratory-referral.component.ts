import { Component, Output, EventEmitter, Input, HostListener, OnInit } from '@angular/core';
import { AppSelectComponent } from '../app-select/app-select.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { TranslateModule } from '@ngx-translate/core';
import { ToastrService } from 'ngx-toastr';
import { TranslationService } from '@shared/services/translation.service';
import { LaboratoryReferralService } from '../../../../services/api/laboratory-referral.service';
import { LaboratoryReferralViewModel, CreateLaboratoryReferralRequest } from '@shared/models/laboratory-referral.model';
@Component({

  selector: 'app-laboratory-referral',
  standalone: true,
  templateUrl: './laboratory-referral.component.html',
  styleUrls: ['./laboratory-referral.component.css'],
  imports: [
    CommonModule,  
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
export class LaboratoryReferralComponent implements OnInit {
  @Input() value: string = '';
  @Input() disabled: boolean = false;
  @Output() closeSidebar = new EventEmitter<void>();  
  @Output() valueChange = new EventEmitter<string>();
  @Output() openTestOrderModal = new EventEmitter<void>();
  @Input() patient: any;
  @Input() appointmentId: string = '';
  @Input() data: LaboratoryReferralViewModel = {
    patientId: '',
    orderedTests: '',
    sampleCollectionTime: new Date().toISOString(),
    referralType: 'single',
    additionalInformation: '',
    selectedTestOrder: []
  };
  @Output() dataChange = new EventEmitter<LaboratoryReferralViewModel>();
  @Input() selectedTestOrder: string[] = [];
  @Output() selectedTestOrderChange = new EventEmitter<string[]>();
  @Input() testOrderOptions: any[] = [];

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService,
    private laboratoryReferralService: LaboratoryReferralService
  ) {}

  laboratoryTestError = false;
  sampleCollectionError = false;
  selectedTestOrderError = false;
  sampleCollectionTimeError = false;
  screenWidth: number;

  // Getter/setter for sampleCollectionTime to handle Date/string conversion
  get sampleCollectionTimeString(): string {
    if (this.data.sampleCollectionTime instanceof Date) {
      return this.data.sampleCollectionTime.toISOString().split('T')[0];
    }
    return this.data.sampleCollectionTime as string;
  }

  set sampleCollectionTimeString(value: string) {
    this.data.sampleCollectionTime = value;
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
    if (!this.data.laboratoryTestOptions) {
      this.data.laboratoryTestOptions = [
        { value: 'blood-test', title: 'Blood Test' },
        { value: 'urine-test', title: 'Urine Test' },
        { value: 'stool-test', title: 'Stool Test' },
        { value: 'culture-test', title: 'Culture Test' }
      ];
    }
    
    if (!this.data.sampleCollectionOptions) {
      this.data.sampleCollectionOptions = [
        { value: 'clinic', title: 'Clinic' },
        { value: 'home', title: 'Home' },
        { value: 'hospital', title: 'Hospital' },
        { value: 'lab', title: 'Laboratory' }
      ];
    }
    
    // Initialize selectedTestOrder if not provided
    if (!this.data.selectedTestOrder) {
      this.data.selectedTestOrder = [];
    }
    
    // Load existing laboratory referrals if appointment ID is provided
    if (this.appointmentId) {
      this.loadExistingReferrals();
    }
  }

  onCloseSidebar() {
    this.showWarningMessage();
    this.closeSidebar.emit();
  }

  onOpenTestOrderModal() {
    this.openTestOrderModal.emit();
  }

  onFieldChange() {
    // Update orderedTests from selectedTestOrder
    if (this.data.selectedTestOrder && this.data.selectedTestOrder.length > 0) {
      this.data.orderedTests = this.data.selectedTestOrder.join(', ');
    }
    this.dataChange.emit({ ...this.data });
  }

  onSelectedTestOrderChange(selected: string[]) {
    this.data.selectedTestOrder = selected;
    this.data.orderedTests = selected.join(', ');
    this.dataChange.emit({ ...this.data });
    this.selectedTestOrderChange.emit(selected);
  }

  getTestOrderTitle(value: string): string {
    const found = this.testOrderOptions.find(option => option.value === value);
    return found ? found.title : value;
  }

  isValidDate(input: string | Date) {
    const date = new Date(input);
    return !isNaN(date.getTime());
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
    this.laboratoryTestError = !this.data.orderedTests || this.data.orderedTests === '';
    this.sampleCollectionError = !this.data.sampleCollectionSite || this.data.sampleCollectionSite === '';
    // Check if either orderedTests or selectedTestOrder has content
    this.selectedTestOrderError = (!this.data.orderedTests || this.data.orderedTests === '') && 
                                 (!this.data.selectedTestOrder || !Array.isArray(this.data.selectedTestOrder) || this.data.selectedTestOrder.length === 0);
    this.sampleCollectionTimeError = !this.data.sampleCollectionTime || !this.isValidDate(this.sampleCollectionTimeString);

    if (
      this.laboratoryTestError ||
      this.sampleCollectionError ||
      this.selectedTestOrderError ||
      this.sampleCollectionTimeError
    ) {
      return;
    }

    // Create the laboratory referral
    this.createLaboratoryReferral();
  }

  private createLaboratoryReferral() {
    // Convert sampleCollectionTime to proper ISO format for backend
    let sampleCollectionTime: string;
    if (this.data.sampleCollectionTime instanceof Date) {
      sampleCollectionTime = this.data.sampleCollectionTime.toISOString();
    } else {
      // Convert date string to ISO format
      const date = new Date(this.data.sampleCollectionTime);
      sampleCollectionTime = date.toISOString();
    }

    const referralRequest: CreateLaboratoryReferralRequest = {
      patientId: this.data.patientId,
      appointmentId: this.data.appointmentId,
      orderedTests: this.data.orderedTests,
      sampleCollectionTime: sampleCollectionTime,
      sampleCollectionSite: this.data.sampleCollectionSite,
      referralType: this.data.referralType,
      unit: this.data.unit,
      priority: this.data.priority,
      instructions: this.data.instructions,
      additionalInformation: this.data.additionalInformation
    };

    this.laboratoryReferralService.createLaboratoryReferral(referralRequest).subscribe({
      next: (response) => {
        console.log('Laboratory referral created successfully:', response);
        this.showSuccessMessage();
        this.closeSidebar.emit();
      },
      error: (error) => {
        console.error('Error creating laboratory referral:', error);
        this.showErrorMessage();
      }
    });
  }

  private loadExistingReferrals() {
    if (!this.appointmentId) return;

    this.laboratoryReferralService.getLaboratoryReferralsByAppointment(this.appointmentId).subscribe({
      next: (referrals) => {
        if (referrals && referrals.length > 0) {
          // Load the first referral or merge data
          const existingReferral = referrals[0];
          this.data = {
            ...this.data,
            ...existingReferral,
            selectedTestOrder: existingReferral.orderedTests ? existingReferral.orderedTests.split(', ') : []
          };
          this.dataChange.emit(this.data);
        }
      },
      error: (error) => {
        console.error('Error loading existing referrals:', error);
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


}
 