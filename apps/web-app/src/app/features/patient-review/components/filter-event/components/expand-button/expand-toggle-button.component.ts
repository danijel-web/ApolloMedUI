import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-expand-toggle-button',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './expand-toggle-button.component.html',
  styleUrls: ['./expand-toggle-button.component.css']
})
export class ExpandToggleButtonComponent {
  @Input() label: string = '';
  @Input() expanded: boolean = false;
  @Output() expandedChange = new EventEmitter<boolean>();

  toggle() {
    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
  }
} 