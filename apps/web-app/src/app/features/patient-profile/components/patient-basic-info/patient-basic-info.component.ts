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

  showError = {
    zipCode: false
  };

  zipCodeErrorMessage = '';

  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.patientService.getPatientInfo(this.patient.id).subscribe({
      next: (data) => {
        this.patientInfo = data;
        console.log("patient-info", this.patientInfo);
        
        this.streetAddress = this.patientInfo.addressViewModel?.streetAddress;
        this.zipCode = this.patientInfo.addressViewModel?.zipCode;
        this.country = this.patientInfo.addressViewModel?.country;
        this.phone = this.patientInfo.primaryContactViewModel?.phoneNumber;
        this.email = this.patientInfo.primaryContactViewModel?.email;
        this.homeType = this.patientInfo.homeMunicipality;
        this.language = this.patientInfo.language;
        this.serviceLanguage = this.patientInfo.serviceLanguage;
        this.citizenship = this.patientInfo.city;
        this.additionalAddress = this.patientInfo.addressViewModel?.addressType;
        this.showAdditionalAddress = this.patientInfo.addressViewModel?.addressType ? true : false;
        this.additionalContact = this.patientInfo.primaryContactViewModel?.relation;
        this.showAdditionalContact = this.patientInfo.primaryContactViewModel?.relation ? true : false;
        this.additionalContactPerson = this.patientInfo.primaryContactViewModel?.contactName;
        this.showAdditionalContactPerson = this.patientInfo.primaryContactViewModel?.contactName ? true : false;
        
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
    // ZipCode validation
    const zipCodeValue = this.zipCode || '';
    if (!zipCodeValue) {
      this.showError.zipCode = false;
      this.zipCodeErrorMessage = 'Zip code is required';
    } else if (!this.zipCodePattern.test(zipCodeValue)) {
      this.showError.zipCode = false;
      this.zipCodeErrorMessage = 'Invalid input';
    } else {
      this.showError.zipCode = true;
      this.zipCodeErrorMessage = '';
    }

    

    if (!this.showError.zipCode) {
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
} 