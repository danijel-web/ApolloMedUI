import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { dummyContactPersons, ContactPerson } from '../../../../utils/dummy';
import { AppImagePickerComponent } from '../../../../shared/components/app-image-picker/app-image-picker.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-contacts-organizations',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppImagePickerComponent, AppInputComponent],
  templateUrl: './contacts-organizations.component.html',
  styleUrls: ['./contacts-organizations.component.css']
})
export class ContactsOrganizationsComponent {
  @Input() patient: any;
  contactPersons: ContactPerson[] = dummyContactPersons;
  organizations: any[] = [];

  showAddModal = false;
  newContact: Partial<ContactPerson> = {
    avatar: '',
    name: '',
    relation: '',
    isPrimary: false,
    address: '',
    email: '',
    phone: '',
    disclosure: true,
    payer: ''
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
  phonePattern = /^\+?[0-9]{7,15}$/;
  relationPattern = /.+/;
  addressPattern = /.+/;
  payerPattern = /.+/;

  // Validation patterns for organization
  orgNamePattern = /.+/;
  orgAddressPattern = /.+/;
  orgPhonePattern = /^\+?[0-9]{7,15}$/;
  orgEmailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  // Show error state for each field
  showError = {
    name: false,
    email: false,
    phone: false,
    relation: false,
    address: false,
    payer: false,
    avatar: false
  };

  // Show error state for organization fields
  orgShowError = {
    name: false,
    address: false,
    phone: false,
    email: false
  };

  openAddContactModal() {
    this.showAddModal = true;
    this.newContact = {
      avatar: '',
      name: '',
      relation: '',
      isPrimary: false,
      address: '',
      email: '',
      phone: '',
      disclosure: true,
      payer: ''
    };
    this.showError = {
      name: false,
      email: false,
      phone: false,
      relation: false,
      address: false,
      payer: false,
      avatar: false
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
    const validName = this.namePattern.test(this.newContact.name || '');
    const validEmail = this.emailPattern.test(this.newContact.email || '');
    const validPhone = this.phonePattern.test(this.newContact.phone || '');
    const validRelation = this.relationPattern.test(this.newContact.relation || '');
    const validAddress = this.addressPattern.test(this.newContact.address || '');
    const validPayer = this.payerPattern.test(this.newContact.payer || '');
    const validAvatar = !!this.newContact.avatar;
    this.showError.name = !validName;
    this.showError.email = !validEmail;
    this.showError.phone = !validPhone;
    this.showError.relation = !validRelation;
    this.showError.address = !validAddress;
    this.showError.payer = !validPayer;
    this.showError.avatar = !validAvatar;
    if (!validName || !validEmail || !validPhone || !validRelation || !validAddress || !validPayer || !validAvatar) {
      return;
    }
    if (this.newContact.isPrimary) {
      this.contactPersons.forEach(person => person.isPrimary = false);
    }
    this.contactPersons.push({
      avatar: this.newContact.avatar || 'https://randomuser.me/api/portraits/lego/1.jpg',
      name: this.newContact.name || '',
      relation: this.newContact.relation || '',
      isPrimary: !!this.newContact.isPrimary,
      address: this.newContact.address || '',
      email: this.newContact.email || '',
      phone: this.newContact.phone || '',
      disclosure: !!this.newContact.disclosure,
      payer: this.newContact.payer || ''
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

  removeContactPerson(index: number): void {
    this.contactPersons.splice(index, 1);
  }

  onNewContactImageSelected(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.newContact.avatar = e.target?.result as string;
      this.showError.avatar = false;
    };
    reader.readAsDataURL(file);
  }
} 