import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-disclusures-consents',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './disclusures-consents.component.html',
  styleUrls: ['./disclusures-consents.component.css']
})
export class DisclusuresConsentsComponent {
  @Input() patient: any;
  aboutNationalPatientData: boolean = false;
  informationProvidedToGuardian: boolean = false;
  visibilityOfSocialAndHealthcareData: boolean = false;
  sendingRemindersViaTextMessage: boolean = false;
  sendingHealthInformationViaTextMessage: boolean = false;
  sendingEmails: boolean = false;
  disclosureOfInformation: boolean = false;
  
} 