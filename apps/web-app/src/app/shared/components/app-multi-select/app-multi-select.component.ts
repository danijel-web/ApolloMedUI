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
  @Input() options: {label: string, value: string}[] = [];
  @Input() selected: string[] = [];
  @Input() prefixIcon: string = '';
  @Input() suffixIcon: string = '';
  @Output() selectedChange = new EventEmitter<string[]>();
  isOpen = false;

  get selectedLabels(): string {
    return this.options.filter(o => this.selected.includes(o.value)).map(o => o.label).join(', ');
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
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
    }
  }
} 