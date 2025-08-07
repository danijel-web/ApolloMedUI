import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-contacts-organizations',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppInputComponent],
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
    disclosure: true,
    payer: false
  };

  showAddOrganizationModal = false;
  newOrganization = {
    name: '',
    address: '',
    phone: '',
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

  // Validation patterns for organization
  orgNamePattern = /.+/;
  orgAddressPattern = /.+/;
  orgPhonePattern = /^\+?[0-9]{7,15}$/;
  orgEmailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  personalIdNumberPattern = /^[0-9]{6}[-+A][0-9]{3}[A-Z0-9]$/;
  personalIdNumberErrorMessage = '';
  emailErrorMessage = '';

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
    name: false,
    address: false,
    phone: false,
    email: false
  };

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
      disclosure: true,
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
  }

  openAddOrganizationModal() {
    this.showAddOrganizationModal = true;
    this.newOrganization = {
      name: '',
      address: '',
      phone: '',
      email: ''
    };
    this.orgShowError = {
      name: false,
      address: false,
      phone: false,
      email: false
    };
  }

  closeAddOrganizationModal() {
    this.showAddOrganizationModal = false;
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
      disclosureOfInformation: this.newContact['disclosure'],
      isPayer: this.newContact['payer']
    }
    this.patientService.savePatientContacts(contactInfo).subscribe({
      next: (data) => {
        this.notificationService.showSuccess('Contact information updated successfully!');
        this.contactPersons.push(data.data);
      },
      error: (error) => {
        console.error('Error loading contact persons information:', error);
        this.error = 'Failed to load contact persons information. Please try again later.';
      }
    });
    this.closeAddModal();
  }

  saveNewOrganization() {
    // Validate fields
    const validName = this.orgNamePattern.test(this.newOrganization.name || '');
    const validAddress = this.orgAddressPattern.test(this.newOrganization.address || '');
    const validPhone = this.orgPhonePattern.test(this.newOrganization.phone || '');
    const validEmail = this.orgEmailPattern.test(this.newOrganization.email || '');
    this.orgShowError.name = !validName;
    this.orgShowError.address = !validAddress;
    this.orgShowError.phone = !validPhone;
    this.orgShowError.email = !validEmail;
    if (!validName || !validAddress || !validPhone || !validEmail) {
      return;
    }
    // Add new organization to the organizations array
    this.organizations.push({
      name: this.newOrganization.name,
      address: this.newOrganization.address,
      phone: this.newOrganization.phone,
      email: this.newOrganization.email
    });
    this.closeAddOrganizationModal();
  }

  removeContactPerson(id: string): void {
    this.patientService.deletePatientContacts(id).subscribe({
      next: (data) => {
        this.notificationService.showSuccess('Contact information deleted successfully!');
        this.contactPersons = this.contactPersons.filter(person => person.id !== id);
      },
      error: (error) => {
        console.error('Error deleting contact persons information:', error);
        this.error = 'Failed to delete contact persons information. Please try again later.';
      }
    });
  }


} 