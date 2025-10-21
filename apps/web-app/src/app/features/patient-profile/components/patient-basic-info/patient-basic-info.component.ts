import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from "../../../../services/patient/patient.service";
import { NotificationService } from '@shared/services/notification.service';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-patient-basic-info',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, AppSelectComponent, MatIconModule, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './patient-basic-info.component.html',
  styleUrls: ['./patient-basic-info.component.css']
})
export class PatientBasicInfoComponent {
  @Input() patient: any;

  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) {}
  
  patientInfo: any;
  patientId: string;
  streetAddress: string = '';
  zipCode: string = '';
  country: string = '';
  phone: string = '';
  email: string = '';
  homeType: string = '';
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

  homeOptions = ['House', 'Apartment', 'Other'];
  countryOptions = ['USA', 'Canada', 'Other'];
  languageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  serviceLanguageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  citizenshipOptions = ['Finland', 'Sweden', 'Estonia', 'Other'];
  rightToTreatmentOptions = ['Yes', 'No'];
  interpretingLanguageOptions = ['Finnish', 'Swedish', 'English', 'Other'];
  occupationOptions = ['Employed', 'Unemployed', 'Student', 'Retired', 'Other'];
  employedOptions = ['Yes', 'No'];
  residentOfCareHomeOptions = ['Yes', 'No'];
  researchPatientOptions = ['Yes', 'No'];

  isLoading: boolean = false;
  error: string | null = null;

  phonePattern = /^\+?[0-9]{7,15}$/;
  zipCodePattern = /^[0-9]{5}$/; // Adjust if your zip code format is different
  emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  streetAddressPattern = /.+/;

  zipCodeErrorMessage = '';
  emailErrorMessage = '';
  phoneErrorMessage = '';

  homeShowError = {
    zipCode: false,
    email: false,
    phone: false,
    streetAddress: false,
    homeType: false,
    country: false,
    language: false,
    serviceLanguage: false,
    citizenship: false
  };

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;
    
    // Ensure all additional fields start in the correct state
    this.showAdditionalAddress = false;
    this.showAdditionalContact = false;
    this.showAdditionalContactPerson = false;
    this.additionalAddress = '';
    this.additionalContact = '';
    this.additionalContactPerson = '';

    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.patientService.getPatientInfo(this.patient.id).subscribe({
      next: (data) => {
        this.patientInfo = data;
        
        this.streetAddress = this.patientInfo.addressViewModel?.streetAddress;
        this.zipCode = this.patientInfo.addressViewModel?.zipCode;
        this.phone = this.patientInfo.primaryContactViewModel?.phoneNumber;
        this.email = this.patientInfo.primaryContactViewModel?.email;
        this.homeType = this.patientInfo.homeMunicipality ? this.patientInfo.homeMunicipality : '';
        this.country = this.patientInfo.addressViewModel?.country ? this.patientInfo.addressViewModel?.country : '';
        this.language = this.patientInfo.language ? this.patientInfo.language : '';
        this.serviceLanguage = this.patientInfo.serviceLanguage ? this.patientInfo.serviceLanguage : '';
        this.citizenship = this.patientInfo.city ? this.patientInfo.city : '';
        
        // Reset additional fields first
        this.additionalAddress = '';
        this.additionalContact = '';
        this.additionalContactPerson = '';
        this.showAdditionalAddress = false;
        this.showAdditionalContact = false;
        this.showAdditionalContactPerson = false;
        
        // Only set values if there's actual meaningful data (not placeholder/test data)
        if (this.patientInfo.addressViewModel?.addressType && 
            this.patientInfo.addressViewModel.addressType.trim() &&
            !this.isPlaceholderData(this.patientInfo.addressViewModel.addressType)) {
          this.additionalAddress = this.patientInfo.addressViewModel.addressType;
          this.showAdditionalAddress = true;
        }
        
        if (this.patientInfo.primaryContactViewModel?.relation && 
            this.patientInfo.primaryContactViewModel.relation.trim() &&
            !this.isPlaceholderData(this.patientInfo.primaryContactViewModel.relation)) {
          this.additionalContact = this.patientInfo.primaryContactViewModel.relation;
          this.showAdditionalContact = true;
        }
        
        if (this.patientInfo.primaryContactViewModel?.contactName && 
            this.patientInfo.primaryContactViewModel.contactName.trim() &&
            !this.isPlaceholderData(this.patientInfo.primaryContactViewModel.contactName)) {
          this.additionalContactPerson = this.patientInfo.primaryContactViewModel.contactName;
          this.showAdditionalContactPerson = true;
        }
        
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading patient personal information:', error);
        this.error = 'Failed to load patient personal information. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  savePatientInfo() {
   // zipcode validation
   const zipCodeValue = this.zipCode || '';
   let validZipCode = true;
   if (!zipCodeValue) {
     this.homeShowError.zipCode = true;
     this.zipCodeErrorMessage = 'ZIPCODE_IS_REQUIRED';
     validZipCode = false;
   } else if (!this.zipCodePattern.test(zipCodeValue)) {
     this.homeShowError.zipCode = true;
     this.zipCodeErrorMessage = 'INVALID_INPUT';
     validZipCode = false;
   } else {
     this.homeShowError.zipCode = false;
     this.zipCodeErrorMessage = '';
     validZipCode = true;
   }

   this.homeShowError.zipCode = !validZipCode;

   // email validation
   const emailValue = this.email || '';
   let validEmail = true;
   if (!emailValue) {
     this.homeShowError.email = true;
     this.emailErrorMessage = 'EMAIL_IS_REQUIRED';
     validEmail = false;
   } else if (!this.emailPattern.test(emailValue)) {
     this.homeShowError.email = true;
     this.emailErrorMessage = 'INVALID_INPUT';
     validEmail = false;
   } else {
     this.homeShowError.email = false;
     this.emailErrorMessage = '';
     validEmail = true;
   }

   this.homeShowError.email = !validEmail;

   // phone validation
   const phoneValue = this.phone || '';
   let validPhone = true;
   if (!phoneValue) {
     this.homeShowError.phone = true;
     this.phoneErrorMessage = 'PHONE_NUMBER_IS_REQUIRED';
     validPhone = false;
   } else if (!this.phonePattern.test(phoneValue)) {
     this.homeShowError.phone = true;
     this.phoneErrorMessage = 'INVALID_INPUT';
     validPhone = false;
   } else {
     this.homeShowError.phone = false;
     this.phoneErrorMessage = '';
     validPhone = true;
   }

   this.homeShowError.phone = !validPhone;

   const validStreetAddress = this.streetAddressPattern.test(this.streetAddress || '');
   const validHomeType = this.homeType !== '';
   const validCountry = this.country !== '';
   const validLanguage = this.language !== '';
   const validServiceLanguage = this.serviceLanguage !== '';
   const validCitizenship = this.citizenship !== '';

   this.homeShowError.streetAddress = !validStreetAddress;
   this.homeShowError.homeType = !validHomeType;
   this.homeShowError.country = !validCountry;
   this.homeShowError.language = !validLanguage;
   this.homeShowError.serviceLanguage = !validServiceLanguage;
   this.homeShowError.citizenship = !validCitizenship;


   if(!validZipCode || !validEmail || !validPhone || !validStreetAddress || !validHomeType || !validCountry || !validLanguage || !validServiceLanguage || !validCitizenship) {
    return;
   }

    let patientInfo = {
      id: this.patient.id,
      fullName: this.patient.fullName,
      patientId: this.patientId,
      birthday: this.patient.birthday,
      gender: this.patient.gender,
      phoneNumber: this.phone,
      city: this.citizenship,
      language: this.language,
      homeMunicipality: this.homeType,
      serviceLanguage: this.serviceLanguage,
      addressViewModel: {
        streetAddress: this.streetAddress, 
        zipCode: this.zipCode,
        country: this.country,
        addressType: this.additionalAddress,
      },
      primaryContactViewModel: {
        contactName: this.additionalContactPerson,
        phoneNumber: this.patient.phoneNumber,
        email: this.patient.email,
        relation: this.additionalContact      
      }
    }
    this.patientService.savePatientInfo(patientInfo).subscribe({
      next: (data) => {
        console.log("result data", data);
        this.notificationService.showSuccess('Patient information updated successfully!');
      },
      error: (error) => {
        console.error('Error saving patient personal information:', error);
        this.notificationService.showError('Failed to update patient information!');
      }
    });
  }

  onHomeTypeChange(value: string) {
    this.homeType = value;
    if (value) {
      this.homeShowError.homeType = false;
    }
  }

  onCountryChange(value: string) {
    this.country = value;
    if (value) {
      this.homeShowError.country = false;
    }
  }

  onLanguageChange(value: string) {
    this.language = value;
    if (value) {
      this.homeShowError.language = false;
    }
  }

  onServiceLanguageChange(value: string) {
    this.serviceLanguage = value;
    if (value) {
      this.homeShowError.serviceLanguage = false;
    }
  }

  onCitizenshipChange(value: string) {
    this.citizenship = value;
    if (value) {
      this.homeShowError.citizenship = false;
    }
  }

  private isPlaceholderData(value: string): boolean {
    if (!value) return false;
    
    const lowerValue = value.toLowerCase().trim();
    
    // Check for common placeholder patterns
    const placeholderPatterns = [
      'additional address',
      'additional contact information',
      'contact person information',
      'test',
      'sample',
      'placeholder',
      'example',
      'demo'
    ];
    
    // Check if the value matches any placeholder pattern
    return placeholderPatterns.some(pattern => lowerValue.includes(pattern));
  }
} 