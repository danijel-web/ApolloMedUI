import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prohibitions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prohibitions.component.html',
  styleUrls: ['./prohibitions.component.css']
})
export class ProhibitionsComponent {
  @Input() patient: any;
} 