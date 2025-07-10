import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-patient-basic-info',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, AppSelectComponent, MatIconModule],
  templateUrl: './patient-basic-info.component.html',
  styleUrls: ['./patient-basic-info.component.css']
})
export class PatientBasicInfoComponent {
  @Input() patient: any;
  streetAddress: string = '';
  zipCode: string = '';
  country: string = '';
  phone: string = '';
  email: string = '';
  homeType: string = '';
  homeOptions = ['House', 'Apartment', 'Other'];
  countryOptions = ['USA', 'Canada', 'Other'];
  language: string = '';
  serviceLanguage: string = '';
  citizenship: string = '';
  rightToTreatment: string = '';
  interpretingLanguage: string = '';
  occupation: string = '';
  employed: string = '';
  residentOfCareHome: string = '';
  researchPatient: string = '';
  showAdditionalAddress: boolean = false;
  additionalAddress: string = '';
  isAddHovered: boolean = false;
  showAdditionalContact: boolean = false;
  additionalContact: string = '';
  isAddContactHovered: boolean = false;
  showAdditionalContactPerson: boolean = false;
  additionalContactPerson: string = '';
  isAddContactPersonHovered: boolean = false;

  languageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  serviceLanguageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  citizenshipOptions = ['Finland', 'Sweden', 'Estonia', 'Other'];
  rightToTreatmentOptions = ['Yes', 'No'];
  interpretingLanguageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  occupationOptions = ['Employed', 'Unemployed', 'Student', 'Retired', 'Other'];
  employedOptions = ['Yes', 'No'];
  residentOfCareHomeOptions = ['Yes', 'No'];
  researchPatientOptions = ['Yes', 'No'];
} 