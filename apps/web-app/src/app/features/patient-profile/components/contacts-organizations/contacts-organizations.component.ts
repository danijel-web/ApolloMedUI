import { Component, HostListener, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-contacts-organizations',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppInputComponent, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './contacts-organizations.component.html',
  styleUrls: ['./contacts-organizations.component.css']
})
export class ContactsOrganizationsComponent {

  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService,
    private route: ActivatedRoute
  ) {}

  @Input() patient: any;
  patientId: string;
  contactPersons: any[] = [];
  organizations: any[] = [];
  
  error: string | null = null;
  isLoading: boolean = false;
  screenWidth: number;

  showAddModal = false;
  newContact: Partial<any> = {
    personalIdNumber: '',
    fullName: '',
    email: '',
    relationship: '',
    isPrimary: false,
    streetAddress: '',
    zipCode: '',
    city: '',
    phoneNumber: '',
    disclosureOfInformation: false,
    payer: false
  };

  showAddOrganizationModal = false;
  newOrganization = {
    organizationName: '',
    address: '',
    phoneNumber: '',
    email: ''
  };

  // Validation patterns
  namePattern = /.+/;
  emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  phoneNumberPattern = /^\+?[0-9]{7,15}$/;
  relationshipPattern = /.+/;
  streetAddressPattern = /.+/;
  zipCodePattern = /^[0-9]{5}$/;
  cityPattern = /.+/;
  personalIdNumberPattern = /^[0-9]{7}$/;
  personalIdNumberErrorMessage = '';
  emailErrorMessage = '';
  zipCodeErrorMessage = '';
  phoneNumberErrorMessage = '';

  // Validation patterns for organization
  orgNamePattern = /.+/;
  orgAddressPattern = /.+/;
  orgPhonePattern = /^\+?[0-9]{7,15}$/;
  orgEmailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  // Show error state for each field
  showError = {
    fullName: false,
    email: false,
    phoneNumber: false,
    relationship: false,
    streetAddress: false,
    zipCode: false,
    city: false,
    personalIdNumber: false
  };

  // Show error state for organization fields
  orgShowError = {
    organizationName: false,
    address: false,
    phoneNumber: false,
    email: false
  };

  editIndex: number | null = null;

@HostListener('window:resize', ['$event'])
 onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
 }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.isLoading = true;
    this.error = null;

    forkJoin({
      contacts: this.patientService.getPatientContacts(this.patient.id),
      organizations: this.patientService.getPatientOrganizations(this.patient.id)
    }).subscribe({
      next: ({ contacts, organizations }) => {
        this.contactPersons = contacts;
        this.organizations = organizations;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading contact persons or organizations information:', error);
        this.error = 'Failed to load contact persons or organizations information. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  openAddContactModal() {
    this.showAddModal = true;
    this.newContact = {
      personalIdNumber: '',
      fullName: '',
      email: '',
      relationship: '',
      isPrimary: false,
      streetAddress: '',
      zipCode: '',
      city: '',
      phoneNumber: '',
      disclosureOfInformation: true,
      payer: false
    };
    this.showError = {
      fullName: false,
      email: false,
      phoneNumber: false,
      relationship: false,
      streetAddress: false,
      zipCode: false,
      city: false,
      personalIdNumber: false
    };
  }

  closeAddModal() {
    this.showAddModal = false;
    this.editIndex = null;
  }

  openAddOrganizationModal() {
    this.showAddOrganizationModal = true;
    this.newOrganization = {
      organizationName: '',
      address: '',
      phoneNumber: '',
      email: ''
    };
    this.orgShowError = {
      organizationName: false,
      address: false,
      phoneNumber: false,
      email: false
    };
  }

  closeAddOrganizationModal() {
    this.showAddOrganizationModal = false;
    this.editIndex = null;
  }

  saveNewContact() {
    // Validate fields
    const validFullName = this.namePattern.test(this.newContact['fullName'] || '');
    // Email validation
    const emailValue = this.newContact['email'] || '';
    let validEmail = true;
    if (!emailValue) {
      this.showError.email = true;
      this.emailErrorMessage = 'EMAIL_IS_REQUIRED';
      validEmail = false;
    } else if (!this.emailPattern.test(emailValue)) {
      this.showError.email = true;
      this.emailErrorMessage = 'INVALID_INPUT';
      validEmail = false;
    } else {
      this.showError.email = false;
      this.emailErrorMessage = '';
      validEmail = true;
    }
    // PersonalIdNumber validation
    const personalIdNumberValue = this.newContact['personalIdNumber'] || '';
    let validPersonalIdNumber = true;
    if (!personalIdNumberValue) {
      this.showError.personalIdNumber = true;
      this.personalIdNumberErrorMessage = 'PERSONAL_ID_NUMBER_IS_REQUIRED';
      validPersonalIdNumber = false;
    } else if (!this.personalIdNumberPattern.test(personalIdNumberValue)) {
      this.showError.personalIdNumber = true;
      this.personalIdNumberErrorMessage = 'INVALID_INPUT';
      validPersonalIdNumber = false;
    } else {
      this.showError.personalIdNumber = false;
      this.personalIdNumberErrorMessage = '';
      validPersonalIdNumber = true;
    }

   // zipcode validation
   const zipCodeValue = this.newContact['zipCode'] || '';
   let validZipCode = true;
   if (!zipCodeValue) {
     this.showError.zipCode = true;
     this.zipCodeErrorMessage = 'ZIPCODE_IS_REQUIRED';
     validZipCode = false;
   } else if (!this.zipCodePattern.test(zipCodeValue)) {
     this.showError.zipCode = true;
     this.zipCodeErrorMessage = 'INVALID_INPUT';
     validZipCode = false;
   } else {
     this.showError.zipCode = false;
     this.zipCodeErrorMessage = '';
     validZipCode = true;
   }

    // phone number validation
    const phoneNumberValue = this.newContact['phoneNumber'] || '';
    let validPhoneNumber = true;
    if (!phoneNumberValue) {
      this.showError.phoneNumber = true;
      this.phoneNumberErrorMessage = 'PHONE_NUMBER_IS_REQUIRED';
      validPhoneNumber = false;
    } else if (!this.phoneNumberPattern.test(phoneNumberValue)) {
      this.showError.phoneNumber = true;
      this.phoneNumberErrorMessage = 'INVALID_INPUT';
      validPhoneNumber = false;
    } else {
      this.showError.phoneNumber = false;
      this.phoneNumberErrorMessage = '';
      validPhoneNumber = true;
    }

    const validCity = this.cityPattern.test(this.newContact['city'] || '');
    const validRelationship = this.relationshipPattern.test(this.newContact['relationship'] || '');
    const validStreetAddress = this.streetAddressPattern.test(this.newContact['streetAddress'] || '');
    this.showError.fullName = !validFullName;
    this.showError.zipCode = !validZipCode;
    this.showError.city = !validCity;
    this.showError.phoneNumber = !validPhoneNumber;
    this.showError.relationship = !validRelationship;
    this.showError.streetAddress = !validStreetAddress;

    if (!validFullName || !validPersonalIdNumber || !validRelationship || !validStreetAddress || !validZipCode || !validCity || !validPhoneNumber  || !validEmail) {
      return;
    }
    let contactInfo = {
      patientId: this.patient.id,
      fullName: this.newContact['fullName'],
      personalIdNumber: this.newContact['personalIdNumber'],
      relationship: this.newContact['relationship'],
      isPrimaryContact: this.newContact['isPrimary'],
      streetAddress: this.newContact['streetAddress'],
      zipCode: this.newContact['zipCode'],
      city: this.newContact['city'],
      phoneNumber: this.newContact['phoneNumber'],
      email: this.newContact['email'],
      disclosureOfInformation: this.newContact['disclosureOfInformation'],
      isPayer: this.newContact['payer']
    }
    if (this.editIndex !== null && this.editIndex > -1) {
      this.contactPersons[this.editIndex] = { ...this.contactPersons[this.editIndex], ...contactInfo };
      this.editIndex = null;
    } else {
      this.contactPersons.push(contactInfo);
    }
    this.closeAddModal();
  }

  saveNewOrganization() {
    // Email validation
    const emailValue = this.newOrganization['email'] || '';
    let validEmail = true;
    if (!emailValue) {
      this.showError.email = true;
      this.emailErrorMessage = 'EMAIL_IS_REQUIRED';
      validEmail = false;
    } else if (!this.emailPattern.test(emailValue)) {
      this.showError.email = true;
      this.emailErrorMessage = 'INVALID_INPUT';
      validEmail = false;
    } else {
      this.showError.email = false;
      this.emailErrorMessage = '';
      validEmail = true;
    }

    // phone number validation
    const phoneNumberValue = this.newOrganization['phoneNumber'] || '';
    let validPhoneNumber = true;
        if (!phoneNumberValue) {
          this.showError.phoneNumber = true;
          this.phoneNumberErrorMessage = 'PHONE_NUMBER_IS_REQUIRED';
          validPhoneNumber = false;
        } else if (!this.phoneNumberPattern.test(phoneNumberValue)) {
          this.showError.phoneNumber = true;
          this.phoneNumberErrorMessage = 'INVALID_INPUT';
          validPhoneNumber = false;
        } else {
          this.showError.phoneNumber = false;
          this.phoneNumberErrorMessage = '';
          validPhoneNumber = true;
        }
    // Validate fields
    const validName = this.orgNamePattern.test(this.newOrganization.organizationName || '');
    const validAddress = this.orgAddressPattern.test(this.newOrganization.address || '');
    this.orgShowError.organizationName = !validName;
    this.orgShowError.address = !validAddress;
    this.orgShowError.phoneNumber = !validPhoneNumber;
    this.orgShowError.email = !validEmail;
    if (!validName || !validAddress || !validPhoneNumber || !validEmail) {
      return;
    }
    const orgInfo = {
      patientId: this.patient.id,
      organizationName: this.newOrganization.organizationName,
      address: this.newOrganization.address,
      phoneNumber: this.newOrganization.phoneNumber,
      email: this.newOrganization.email
    };
    if (this.editIndex !== null && this.editIndex > -1) {
      this.organizations[this.editIndex] = { ...this.organizations[this.editIndex], ...orgInfo };
      this.editIndex = null;
    } else {
      this.organizations.push(orgInfo);
    }
    this.closeAddOrganizationModal();
  }

  removeContactPerson(id: string): void {
    this.contactPersons = this.contactPersons.filter(person => person.id !== id);
  }

  editContactPerson(person: any): void {
    this.showAddModal = true;
    this.editIndex = this.contactPersons.findIndex(p => p === person);
    this.newContact = {
      personalIdNumber: person.personalIdNumber || '',
      fullName: person.fullName || '',
      email: person.email || '',
      relationship: person.relationship || '',
      isPrimary: person.isPrimaryContact || false,
      streetAddress: person.streetAddress || '',
      zipCode: person.zipCode || '',
      city: person.city || '',
      phoneNumber: person.phoneNumber || '',
      disclosureOfInformation: person.disclosureOfInformation ?? true,
      payer: person.isPayer || false
    };
  }

  editContactOrganization(org: any): void {
    this.showAddOrganizationModal = true;
    this.editIndex = this.organizations.findIndex(o => o === org);
    this.newOrganization = { ...org };
  }

  saveContactsOrganizations() {
    forkJoin([
      this.patientService.savePatientContacts(this.contactPersons),
      this.patientService.savePatientOrganizations(this.organizations)
    ]).subscribe({
      next: ([contactResult, organizationResult]) => {
        this.notificationService.showSuccess('Contacts and organizations saved successfully');
      },
      error: (error) => {
        console.error('Error saving contacts or organizations:', error);
        this.error = 'Failed to save contacts or organizations. Please try again later.';
      }
    });
  }
} 