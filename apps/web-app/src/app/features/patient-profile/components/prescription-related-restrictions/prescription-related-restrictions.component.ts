import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prescription-related-restrictions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prescription-related-restrictions.component.html',
  styleUrls: ['./prescription-related-restrictions.component.css']
})
export class PrescriptionRelatedRestrictionsComponent {
  @Input() patient: any;
} 