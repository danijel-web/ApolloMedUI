import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-referral',
  standalone: true,
  imports: [CommonModule, AppInputComponent, FormsModule],
  templateUrl: './image-referral.component.html',
  styleUrls: ['./image-referral.component.css']
})
export class ImageReferralComponent {
  @Output() closeSidebar = new EventEmitter<void>();
  imagingChoice: string = '';
  urgency_study: string = '';
  radiological: string = '';
  pregnant: string = '';
  text: string = '';
  
  onCloseSidebar() {
    this.closeSidebar.emit();
  }
} 