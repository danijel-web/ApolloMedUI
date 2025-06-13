import { Component, EventEmitter, Input, Output, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppInputComponent } from '../app-input/app-input.component';
import { MatTimepickerModule, MatTimepicker } from '@angular/material/timepicker';

@Component({
    selector: 'app-date-time-picker',
    standalone: true,
    imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule, FormsModule, AppInputComponent, MatTimepickerModule, ReactiveFormsModule],
    templateUrl: './app-date-time-picker.component.html',
    styleUrls: ['./app-date-time-picker.component.css']
})
export class AppDateTimePickerComponent implements OnChanges {
    @Input() value: string = '';
    @Input() disabled: boolean = false;
    @Output() valueChange = new EventEmitter<string>();
    formControl: FormControl<Date | null>;

    @ViewChild('datePicker') datePicker!: MatDatepicker<Date>;
    @ViewChild('timePicker') timePicker!: MatTimepicker<Date>;
    dateString: string = '';
    timeString: string = '';
    dateTime: Date = new Date();

    ngOnChanges(changes: SimpleChanges) {
        if (changes['value'] && changes['value'].currentValue) {
            console.log('Value changed in date-time picker:', changes['value'].currentValue);
            this.initializeDateTime(changes['value'].currentValue);
        }
    }

    private initializeDateTime(value: string) {
        try {
            const date = new Date(value);
            if (!isNaN(date.getTime())) {
                this.dateTime = date;
                const mm = String(date.getMonth() + 1).padStart(2, '0');
                const dd = String(date.getDate()).padStart(2, '0');
                const yyyy = date.getFullYear();
                const hh = String(date.getHours()).padStart(2, '0');
                const min = String(date.getMinutes()).padStart(2, '0');
                
                this.dateString = `${mm}/${dd}/${yyyy}`;
                this.timeString = `${hh}:${min}`;
                console.log('Initialized date:', this.dateString, 'time:', this.timeString);
            }
        } catch (error) {
            console.error('Error initializing date time:', error);
        }
    }

    // Keep stringValue in sync with value input
    get stringDateValue(): string {
        return this.dateString;
    }

    get stringTimeValue(): string {
        return this.timeString;
    }

    onValueChange(val: any) {
        console.log("dateTime:", val);
        const date = new Date(val);
        // if (isNaN(date.getTime())) return ''; // Invalid date

        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const yyyy = date.getFullYear();
        const hh = String(date.getHours()).padStart(2, '0');
        const min = String(date.getMinutes()).padStart(2, '0');
        const formatted = `${mm}/${dd}/${yyyy} ${hh}:${min}`;
        this.dateString = formatted.split(' ')[0];
        this.timeString = formatted.split(' ')[1];
        console.log('Formatted:', formatted);
        this.valueChange.emit(formatted);
    }

    // Called when input or datepicker changes
    onDateChange(event: any) {
        console.log('Date change:', event);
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
        let [dateString, timeString] = this.value.split(' ');
        const newString = `${formatted} ${timeString}`;
        this.valueChange.emit(newString);
        console.log('Picker emits:', newString);
        this.dateString = formatted;
    }

    onTimeChange(event: any) {
        console.log('Time change:', event);
        let formatted = '';
        if (event instanceof Date && !isNaN(event.getTime())) {
            // From time picker (Date object)
            const hh = String(event.getHours()).padStart(2, '0');
            const mm = String(event.getMinutes()).padStart(2, '0');
            const ss = String(event.getSeconds()).padStart(2, '0');
            formatted = `${hh}:${mm}:${ss}`;
        } else if (event && event.target) {
            // From input event
            // Accepts "HH:MM" or "HH:MM:SS"
            const value = event.target.value;
            // If only HH:MM, add :00 for seconds
            formatted = /^\d{2}:\d{2}$/.test(value) ? `${value}:00` : value;
        } else if (typeof event === 'string') {
            // Direct string value
            // If only HH:MM, add :00 for seconds
            formatted = /^\d{2}:\d{2}$/.test(event) ? `${event}:00` : event;
        }
        let [dateString, timeString] = this.value.split(' ');
        const newString = `${dateString} ${formatted}`;
        this.valueChange.emit(newString);
        console.log('Picker emits:', newString);
        this.timeString = formatted;
    }

    onDateSuffixClick() {
        this.datePicker.open();
    }

    onTimeSuffixClick() {
        this.timePicker.open();
    }
} 