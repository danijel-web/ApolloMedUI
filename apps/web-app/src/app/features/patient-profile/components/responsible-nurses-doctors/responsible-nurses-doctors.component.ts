import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-responsible-nurses-doctors',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './responsible-nurses-doctors.component.html',
  styleUrls: ['./responsible-nurses-doctors.component.css']
})
export class ResponsibleNursesDoctorsComponent {
  @Input() patient: any;
} 