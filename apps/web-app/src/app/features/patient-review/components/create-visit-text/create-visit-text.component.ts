import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-create-visit-text',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, AppInputComponent],
  templateUrl: './create-visit-text.component.html',
  styleUrls: ['./create-visit-text.component.css']
})
export class CreateVisitTextComponent {
  @Input() patient: any;
  @Output() closeSidebar = new EventEmitter<void>();

  // Checkbox states and labels
  visitText = false;
  interimAssessment = false;
  finalStatement = false;
  remoteReception = false;
  careCall = false;
  consultationRequest = false;
  consultationResponse = false;

  reasonForVisit = '';
  previousInformation = '';
  currentStatus = '';
  plan = '';
  diagnosis = '';

  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 