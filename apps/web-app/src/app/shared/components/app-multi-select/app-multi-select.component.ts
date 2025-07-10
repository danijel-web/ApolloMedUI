import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-multi-select',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule],
  templateUrl: './app-multi-select.component.html',
  styleUrls: ['./app-multi-select.component.css']
})
export class AppMultiSelectComponent {
  @Input() options: {title: string, value: string, desc: string}[] = [];
  @Input() selected: string[] = [];
  @Input() prefixIcon: string = '';
  @Input() suffixIcon: string = '';
  @Input() placeholder: string = 'Select...';
  @Output() selectedChange = new EventEmitter<string[]>();
  isOpen = false;
  filterText: string = '';

  get selectedLabels(): string {
    return this.options.filter(o => this.selected.includes(o.value)).map(o => o.title).join(', ');
  }

  get filteredOptions() {
    if (!this.filterText) return this.options;
    return this.options.filter(o => o.title.toLowerCase().includes(this.filterText.toLowerCase()));
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
    if (!this.isOpen) {
      this.filterText = '';
    }
  }

  onInputFocus() {
    this.isOpen = true;
  }

  selectOption(optionValue: string) {
    const idx = this.selected.indexOf(optionValue);
    if (idx > -1) {
      this.selected = this.selected.filter(v => v !== optionValue);
    } else {
      this.selected = [...this.selected, optionValue];
    }
    this.selectedChange.emit(this.selected);
  }

  isChecked(optionValue: string): boolean {
    return this.selected.includes(optionValue);
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.app-multi-select-dropdown')) {
      this.isOpen = false;
      this.filterText = '';
    }
  }
} 