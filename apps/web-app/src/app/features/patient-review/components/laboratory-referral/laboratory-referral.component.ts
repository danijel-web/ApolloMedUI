import { Component, Output, EventEmitter, Input, HostListener } from '@angular/core';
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
export class LaboratoryReferralComponent {
  @Input() value: string = '';
  @Input() disabled: boolean = false;
  @Output() closeSidebar = new EventEmitter<void>();  
  @Output() valueChange = new EventEmitter<string>();
  @Output() openTestOrderModal = new EventEmitter<void>();
  @Input() patient: any;
  @Input() data: any;
  @Output() dataChange = new EventEmitter<any>();
  @Input() selectedTestOrder: string[] = [];
  @Output() selectedTestOrderChange = new EventEmitter<string[]>();
  @Input() testOrderOptions: any[] = [];

  constructor(
    private toastr: ToastrService,
    private translationService: TranslationService
  ) {}

  laboratoryTestError = false;
  sampleCollectionError = false;
  selectedTestOrderError = false;
  sampleCollectionTimeError = false;
  screenWidth: number;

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

  onOpenTestOrderModal() {
    this.openTestOrderModal.emit();
  }

  onFieldChange() {
    this.dataChange.emit({ ...this.data });
  }

  onSelectedTestOrderChange(selected: string[]) {
    this.data.selectedTestOrder = selected;
    this.dataChange.emit({ ...this.data });
    this.selectedTestOrderChange.emit(selected);
  }

  getTestOrderTitle(value: string): string {
    const found = this.testOrderOptions.find(option => option.value === value);
    return found ? found.title : value;
  }

  isValidDate(input: string) {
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
    this.laboratoryTestError = !this.data.laboratoryTest || this.data.laboratoryTest === '';
    this.sampleCollectionError = !this.data.sampleCollection || this.data.sampleCollection === '';
    this.selectedTestOrderError = !this.data.selectedTestOrder || !Array.isArray(this.data.selectedTestOrder) || this.data.selectedTestOrder.length === 0;
    this.sampleCollectionTimeError = this.data.sampleCollectionTime && !this.isValidDate(this.data.sampleCollectionTime);

    if (
      this.laboratoryTestError ||
      this.sampleCollectionError ||
      this.selectedTestOrderError ||
      this.sampleCollectionTimeError
    ) {
      return;
    }
    console.log("save action go")
    this.showSuccessMessage();
    this.closeSidebar.emit();
  }


}
 