import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app-select.component.html',
  styleUrls: ['./app-select.component.css']
})
export class AppSelectComponent {
  @Input() options: string[] = [];
  @Input() placeholder: string = 'Select';
  @Input() value: string | null = null;
  @Output() valueChange = new EventEmitter<string>();

  isOpen = false;

  select(option: string) {
    this.value = option;
    this.valueChange.emit(option);
    this.isOpen = false;
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  closeDropdown() {
    this.isOpen = false;
  }
} 