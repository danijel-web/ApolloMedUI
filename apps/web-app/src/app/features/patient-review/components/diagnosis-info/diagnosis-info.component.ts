import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-diagnosis-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './diagnosis-info.component.html',
  styleUrls: ['./diagnosis-info.component.css']
})
export class DiagnosisInfoComponent {
  @Input() label: string = '';
  @Input() value: string = '';
} 