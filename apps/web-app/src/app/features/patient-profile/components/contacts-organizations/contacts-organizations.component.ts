import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-contacts-organizations',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppInputComponent, TranslateModule],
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
  contactPersons: any[] = [];
  organizations: any[] = [];
  error: string | null = null;
  patientId: string;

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
  personalIdNumberPattern = /^[0-9]{6}[-+A][0-9]{3}[A-Z0-9]$/;
  personalIdNumberErrorMessage = '';
  emailErrorMessage = '';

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

  ngOnInit(): void {
    this.patientService.getPatientContacts(this.patient.id).subscribe({
      next: (data) => {
        console.log("contact-data", data);
        this.contactPersons = data;
      },
      error: (error) => {
        console.error('Error loading contact persons information:', error);
        this.error = 'Failed to load contact persons information. Please try again later.';
      }
    });

    this.patientService.getPatientOrganizations(this.patient.id).subscribe({
      next: (data) => {
        console.log("organization-data", data);
        this.organizations = data;
      },
      error: (error) => {
        console.error('Error loading Organizations information:', error);
        this.error = 'Failed to load Organizations information. Please try again later.';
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
      this.emailErrorMessage = 'Email is required';
      validEmail = false;
    } else if (!this.emailPattern.test(emailValue)) {
      this.showError.email = true;
      this.emailErrorMessage = 'Invalid input';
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
      this.personalIdNumberErrorMessage = 'Value is required';
      validPersonalIdNumber = false;
    } else if (!this.personalIdNumberPattern.test(personalIdNumberValue)) {
      this.showError.personalIdNumber = true;
      this.personalIdNumberErrorMessage = 'Invalid input';
      validPersonalIdNumber = false;
    } else {
      this.showError.personalIdNumber = false;
      this.personalIdNumberErrorMessage = '';
      validPersonalIdNumber = true;
    }
    const validZipCode = this.zipCodePattern.test(this.newContact['zipCode'] || '');
    const validCity = this.cityPattern.test(this.newContact['city'] || '');
    const validPhone = this.phoneNumberPattern.test(this.newContact['phoneNumber'] || '');
    const validRelationship = this.relationshipPattern.test(this.newContact['relationship'] || '');
    const validStreetAddress = this.streetAddressPattern.test(this.newContact['streetAddress'] || '');
    this.showError.fullName = !validFullName;
    this.showError.zipCode = !validZipCode;
    this.showError.city = !validCity;
    this.showError.phoneNumber = !validPhone;
    this.showError.relationship = !validRelationship;
    this.showError.streetAddress = !validStreetAddress;

    if (!validFullName || !validPersonalIdNumber || !validRelationship || !validStreetAddress || !validZipCode || !validCity || !validPhone  || !validEmail) {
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
    // Validate fields
    const validName = this.orgNamePattern.test(this.newOrganization.organizationName || '');
    const validAddress = this.orgAddressPattern.test(this.newOrganization.address || '');
    const validPhone = this.orgPhonePattern.test(this.newOrganization.phoneNumber || '');
    const validEmail = this.orgEmailPattern.test(this.newOrganization.email || '');
    this.orgShowError.organizationName = !validName;
    this.orgShowError.address = !validAddress;
    this.orgShowError.phoneNumber = !validPhone;
    this.orgShowError.email = !validEmail;
    if (!validName || !validAddress || !validPhone || !validEmail) {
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