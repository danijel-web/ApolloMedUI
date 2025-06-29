import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prescription-related-restrictions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prescription-related-restrictions.component.html',
  styleUrls: ['./prescription-related-restrictions.component.css']
})
export class PrescriptionRelatedRestrictionsComponent {
  @Input() patient: any;
  restriction: boolean = false;
  medicationSubstitutionProhibition: boolean = false;
  prescriptionRenewalProhibition: boolean = false;
  doseDispensingProhibition: boolean = false;
} 