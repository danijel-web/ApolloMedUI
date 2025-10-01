import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslateModule],
  templateUrl: './app-select.component.html',
  styleUrls: ['./app-select.component.css']
})
export class AppSelectComponent {
  @Input() options: string[] = [];
  @Input() placeholder: string = 'Select';
  @Input() value: string | null = null;
  @Input() suffixIcon: string = '';
  @Input() prefixIcon: string = '';
  @Input() disabled: boolean = false;
  @Output() valueChange = new EventEmitter<string>();

  isOpen = false;

  select(option: string) {
    this.value = option;
    this.valueChange.emit(option);
    this.isOpen = false;
  }

  toggleDropdown() {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
    }
  }

  closeDropdown() {
    this.isOpen = false;
  }
} 