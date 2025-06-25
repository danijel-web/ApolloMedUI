import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { dummyContactPersons, ContactPerson } from '../../../../utils/dummy';

@Component({
  selector: 'app-contacts-organizations',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './contacts-organizations.component.html',
  styleUrls: ['./contacts-organizations.component.css']
})
export class ContactsOrganizationsComponent {
  @Input() patient: any;
  contactPersons: ContactPerson[] = dummyContactPersons;

  removeContactPerson(index: number): void {
    this.contactPersons.splice(index, 1);
  }
} 