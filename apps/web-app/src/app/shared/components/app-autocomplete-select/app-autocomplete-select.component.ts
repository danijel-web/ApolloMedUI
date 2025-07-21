import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-autocomplete-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app-autocomplete-select.component.html',
  styleUrls: ['./app-autocomplete-select.component.css']
})
export class AppAutocompleteSelectComponent implements OnChanges {
  @Input() options: string[] = [];
  @Input() value: string = '';
  @Output() valueChange = new EventEmitter<string>();

  @Input() prefixIcon: string = '';
  @Input() suffixIcon: string = '';
  @Input() placeholder: string = '';

  inputValue: string = '';
  showDropdown = false;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['value'] && changes['value'].currentValue !== this.inputValue) {
      this.inputValue = changes['value'].currentValue || '';
    }
  }

  get filteredOptions(): string[] {
    if (!this.inputValue) return this.options;
    return this.options.filter(opt => opt.toLowerCase().includes(this.inputValue.toLowerCase()));
  }

  onInput(event: Event) {
    this.inputValue = (event.target as HTMLInputElement).value;
    this.showDropdown = true;
  }

  onSelect(option: string) {
    this.value = option;
    this.inputValue = option;
    this.valueChange.emit(option);
    this.showDropdown = false;
  }

  onFocus() {
    this.showDropdown = true;
  }

  onBlur() {
    setTimeout(() => this.showDropdown = false, 200);
  }
} 