import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppImagePickerComponent } from '../../../../shared/components/app-image-picker/app-image-picker.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-responsible-nurses-doctors',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule, AppImagePickerComponent, AppSelectComponent, AppInputComponent, TranslateModule],
  templateUrl: './responsible-nurses-doctors.component.html',
  styleUrls: ['./responsible-nurses-doctors.component.css']
})
export class ResponsibleNursesDoctorsComponent {
  @Input() patient: any;

  showAddModal = false;
  newResponsible = {
    name: '',
    role: 'Doctor',
    phone: '',
    email: '',
    avatar: ''
  };

  responsibleList: { name: string; role: string; phone: string; email: string; avatar: string }[] = [];

  // Validation patterns
  namePattern = /.+/;
  phonePattern = /^\+?[0-9]{7,15}$/;
  emailPattern = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  // Validation state
  validation = {
    name: true,
    phone: true,
    email: true,
    avatar: true
  };

  showError = {
    name: false,
    phone: false,
    email: false
  };

  openAddModal() {
    this.showAddModal = true;
    this.newResponsible = {
      name: '',
      role: 'Doctor',
      phone: '',
      email: '',
      avatar: ''
    };
    this.validation = {
      name: true,
      phone: true,
      email: true,
      avatar: true
    };
    this.showError = {
      name: false,
      phone: false,
      email: false
    };
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  saveNewResponsible() {
    // Validate fields
    this.validation.name = this.namePattern.test(this.newResponsible.name);
    this.validation.phone = this.phonePattern.test(this.newResponsible.phone);
    this.validation.email = this.emailPattern.test(this.newResponsible.email);
    this.validation.avatar = !!this.newResponsible.avatar;

    // Set showError for each field if invalid
    this.showError.name = !this.validation.name;
    this.showError.phone = !this.validation.phone;
    this.showError.email = !this.validation.email;

    if (!this.validation.name || !this.validation.phone || !this.validation.email || !this.validation.avatar) {
      return;
    }
    this.responsibleList.push({
      name: this.newResponsible.name,
      role: this.newResponsible.role,
      phone: this.newResponsible.phone,
      email: this.newResponsible.email,
      avatar: this.newResponsible.avatar
    });
    this.closeAddModal();
  }

  removeResponsible(index: number) {
    this.responsibleList.splice(index, 1);
  }

  onNewResponsibleImageSelected(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      this.newResponsible.avatar = e.target?.result as string;
      this.validation.avatar = !!this.newResponsible.avatar;
    };
    reader.readAsDataURL(file);
  }
} 