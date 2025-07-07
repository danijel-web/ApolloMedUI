import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../app-select/app-select.component';
import { AppDatePickerComponent } from '../../../../shared/components/app-date-picker/app-date-picker.component';
import { AppAutocompleteSelectComponent } from '../../../../shared/components/app-autocomplete-select/app-autocomplete-select.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule, AppSelectComponent, AppDatePickerComponent, AppAutocompleteSelectComponent, TranslateModule],
  templateUrl: './create-prescription.component.html',
  styleUrls: ['./create-prescription.component.css']
})
export class CreatePrescriptionComponent {
  @Output() closeSidebar = new EventEmitter<void>();

  name : string = '';
  personalId : string = '';
  identifications : string[] = ['Social Security Number', 'Driver\'s License', 'Passport'];
  identification : string = '';
  explanation : string = '';
  inputField : string = '';
  radioValue : string = 'disease';
  reasonForTreatment : string = '';
  useOfMedicine : string = '';
  recordingMethods : string[] = ['Text only', 'Standard dose'];
  selectedRecordingMethod : string = '';
  dosageInstructions : string = '';
  packageSize : string = '';
  numberOfPackages : string = '';
  startOfMedication : boolean = false;
  iterations : string[] = ['No iteration', 'Determine the number of iterations'];
  selectedIteration : string = '';
  dateTimeValue : string = '';
  drugSubstitutionBan : boolean = false;
  renewProhibited : boolean = false;
  doseDistribution : boolean = false;
  purchaseAbroad : boolean = false;
  infectiousDiseasesAct : boolean = false;
  finalInput : string = '';
  activeIngredients : string[] = ['Metoprolol Orion     25mg     tabletti', 'Metoprolol Orion     25mg     tabletti'];
  selectedActiveIngredient : string = '';


  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 