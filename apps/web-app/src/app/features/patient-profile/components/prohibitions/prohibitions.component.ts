import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-prohibitions',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent],
  templateUrl: './prohibitions.component.html',
  styleUrls: ['./prohibitions.component.css']
})
export class ProhibitionsComponent {
  @Input() patient: any;
  prohibition: boolean = false;
  livingWill: string = '';
  treatmentRefusal: string = '';
  prohibitionOnDisclosureOfAddressInformation: boolean = false;

} 
