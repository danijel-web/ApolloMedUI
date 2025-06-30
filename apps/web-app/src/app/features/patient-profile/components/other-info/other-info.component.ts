import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-other-info',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent],
  templateUrl: './other-info.component.html',
  styleUrls: ['./other-info.component.css']
})
export class OtherInfoComponent {
  @Input() patient: any;
  addtionalInfo: string = '';
  specialArrangements: boolean = false;
  specialArrangementsInfo: string = '';
  appointment: boolean = false;
  wheelchair: boolean = false;
  accessInformation: boolean = false;
  patientUsesWheelchair: boolean = false;

} 