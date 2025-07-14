import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-expressions-of-will',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent],
  templateUrl: './expressions-of-will.component.html',
  styleUrls: ['./expressions-of-will.component.css']
})
export class ExpressionsOfWillComponent {
  @Input() patient: any;
  livingWill: string = '';
  organDonationPreference: string = '';
} 