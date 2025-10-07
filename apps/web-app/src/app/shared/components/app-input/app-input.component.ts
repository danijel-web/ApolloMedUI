import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './app-input.component.html',
  styleUrls: ['./app-input.component.css']
})
export class AppInputComponent {
  @Input() placeholder: string = '';
  @Input() type: string = 'text';
  @Input() name: string = '';
  @Input() id: string = '';
  @Input() value: string = '';
  @Input() readonly: boolean = false;
  @Input() disabled: boolean = false;
  @Input() prefixIcon: string | null = null; // Material icon name
  @Input() suffixIcon: string | null = null; // Material icon name
  @Input() hasPrefixClick: boolean = false;
  @Input() hasSuffixClick: boolean = false;
  @Input() validationPattern: RegExp | null = null;
  @Input() errorMessage: string = 'Invalid input';
  @Input() showError: boolean = false;

  @Output() valueChange = new EventEmitter<string>();
  @Output() prefixClick = new EventEmitter<void>();
  @Output() suffixClick = new EventEmitter<void>();
  @Output() validationChange = new EventEmitter<boolean>();
  @Output() inputClick = new EventEmitter<void>();

  isInvalid: boolean = false;

  onInput(event: Event) {
    const target = event.target as HTMLInputElement;
    const newValue = target.value;
    this.valueChange.emit(newValue);
    
    // Only validate if pattern exists and value is not empty
    if (this.validationPattern && newValue) {
      this.isInvalid = !this.validationPattern.test(newValue);
      this.validationChange.emit(!this.isInvalid);
    } else {
      this.isInvalid = false;
      this.validationChange.emit(true);
    }
  }

  ngOnChanges() {
    if (this.showError) {
      if (this.validationPattern) {
        this.isInvalid = !this.validationPattern.test(this.value || '');
      } else {
        this.isInvalid = !(this.value && this.value.length > 0);
      }
    }
  }

  onInputClick() {
    this.inputClick.emit();
  }
}
