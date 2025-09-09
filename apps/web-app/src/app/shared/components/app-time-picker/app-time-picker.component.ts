import { Component, EventEmitter, Input, Output, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppInputComponent } from '../app-input/app-input.component';
import { MatTimepickerModule, MatTimepicker } from '@angular/material/timepicker';

@Component({
    selector: 'app-time-picker',
    standalone: true,
    imports: [MatFormFieldModule, MatInputModule, MatIconModule, FormsModule, AppInputComponent, MatTimepickerModule, ReactiveFormsModule],
    templateUrl: './app-time-picker.component.html',
    styleUrls: ['./app-time-picker.component.css']
})
export class AppTimePickerComponent implements OnChanges {
    @Input() value: string = '';
    @Input() disabled: boolean = false;
    @Output() valueChange = new EventEmitter<string>();
    @Input() placeholder: string = 'HH:mm:ss';

    @ViewChild('timePicker') timePicker!: MatTimepicker<Date>;
    timeString: string = '';

    ngOnChanges(changes: SimpleChanges) {
        if (changes['value'] && changes['value'].currentValue) {
            this.initializeTime(changes['value'].currentValue);
        }
    }

    private initializeTime(value: string) {
        try {
            // Accepts ISO string or "HH:mm" or "HH:mm:ss"
            let date: Date | null = null;
            if (/^\d{2}:\d{2}$/.test(value)) {
                this.timeString = `${value}:00`;
            } else if (/^\d{2}:\d{2}:\d{2}$/.test(value)) {
                this.timeString = value;
            } else if (value && !isNaN(Date.parse(value))) {
                date = new Date(value);
                const hh = String(date.getHours()).padStart(2, '0');
                const mm = String(date.getMinutes()).padStart(2, '0');
                const ss = String(date.getSeconds()).padStart(2, '0');
                this.timeString = `${hh}:${mm}:${ss}`;
            } else {
                this.timeString = '';
            }
        } catch (error) {
            console.error('Error initializing time:', error);
        }
    }

    get stringTimeValue(): string {
        return this.timeString;
    }

    onValueChange(val: any) {
        let formatted = '';
        if (val instanceof Date && !isNaN(val.getTime())) {
            const hh = String(val.getHours()).padStart(2, '0');
            const mm = String(val.getMinutes()).padStart(2, '0');
            const ss = String(val.getSeconds()).padStart(2, '0');
            formatted = `${hh}:${mm}:${ss}`;
        } else if (val && val.target) {
            const value = val.target.value;
            if (/^\d{2}:\d{2}$/.test(value)) {
                formatted = `${value}:00`;
            } else if (/^\d{2}:\d{2}:\d{2}$/.test(value)) {
                formatted = value;
            } else if (value && !isNaN(Date.parse(value))) {
                const date = new Date(value);
                const hh = String(date.getHours()).padStart(2, '0');
                const mm = String(date.getMinutes()).padStart(2, '0');
                const ss = String(date.getSeconds()).padStart(2, '0');
                formatted = `${hh}:${mm}:${ss}`;
            } else {
                formatted = '';
            }
        } else if (typeof val === 'string') {
            if (/^\d{2}:\d{2}$/.test(val)) {
                formatted = `${val}:00`;
            } else if (/^\d{2}:\d{2}:\d{2}$/.test(val)) {
                formatted = val;
            } else if (val && !isNaN(Date.parse(val))) {
                const date = new Date(val);
                const hh = String(date.getHours()).padStart(2, '0');
                const mm = String(date.getMinutes()).padStart(2, '0');
                const ss = String(date.getSeconds()).padStart(2, '0');
                formatted = `${hh}:${mm}:${ss}`;
            } else {
                formatted = '';
            }
        }
        this.timeString = formatted;
        this.valueChange.emit(formatted);
    }

    onTimeSuffixClick() {
        this.timePicker.open();
    }
}
