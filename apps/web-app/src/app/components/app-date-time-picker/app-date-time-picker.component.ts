import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../app-input/app-input.component';

@Component({
    selector: 'app-date-time-picker',
    standalone: true,
    imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule, FormsModule, AppInputComponent],
    templateUrl: './app-date-time-picker.component.html',
    styleUrls: ['./app-date-time-picker.component.css']
})
export class AppDateTimePickerComponent {
    @Input() value: string = '';
    @Output() valueChange = new EventEmitter<string>();

    @ViewChild('picker') picker!: MatDatepicker<Date>;

    // Keep stringValue in sync with value input
    get stringValue(): string {
        return this.value;
    }

    // Called when input or datepicker changes
    onChange(event: any) {
        let formatted = '';
        if (event instanceof Date && !isNaN(event.getTime())) {
            // From datepicker
            const mm = String(event.getMonth() + 1).padStart(2, '0');
            const dd = String(event.getDate()).padStart(2, '0');
            const yyyy = event.getFullYear();
            formatted = `${mm}/${dd}/${yyyy}`;
        } else if (event && event.target) {
            // From input event
            formatted = event.target.value;
        } else if (typeof event === 'string') {
            // Direct string value
            formatted = event;
        }
        this.valueChange.emit(formatted);
        console.log('Picker emits:', formatted);
    }

    onSuffixClick() {
        this.picker.open();
    }
} 