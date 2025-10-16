import { Component, EventEmitter, Input, Output, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppInputComponent } from '../app-input/app-input.component';
import { MatTimepickerModule, MatTimepicker } from '@angular/material/timepicker';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DateTimeEditDialogComponent } from './date-time-edit-dialog.component';

@Component({
    selector: 'app-date-time-picker',
    standalone: true,
    imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule, FormsModule, AppInputComponent, MatTimepickerModule, ReactiveFormsModule, MatDialogModule],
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

    constructor(private dialog: MatDialog) {}

    ngOnChanges(changes: SimpleChanges) {
        if (changes['value'] && changes['value'].currentValue) {
            console.log('Value changed in date-time picker:', changes['value'].currentValue);
            this.initializeDateTime(changes['value'].currentValue);
        }
    }

    private initializeDateTime(value: string) {
        try {
            // Parse datetime string manually to avoid timezone conversion issues
            // Expected format: YYYY-MM-DDTHH:mm:ss or ISO string
            const isoRegex = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/;
            const match = value.match(isoRegex);
            
            if (match) {
                // Extract components from the string directly (as local time)
                const [, yyyy, mm, dd, hh, min] = match;
                
                this.dateString = `${mm}/${dd}/${yyyy}`;
                this.timeString = `${hh}:${min}`;
                
                // Create Date object using local time constructor (year, month, day, hour, minute, second)
                this.dateTime = new Date(parseInt(yyyy), parseInt(mm) - 1, parseInt(dd), parseInt(hh), parseInt(min), 0);
                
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

    get combinedDateTimeString(): string {
        if (this.dateString && this.timeString) {
            // Convert MM/DD/YYYY to DD/MM/YYYY format
            const [mm, dd, yyyy] = this.dateString.split('/');
            const [hh, min] = this.timeString.split(':');
            return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
        }
        return '';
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

    onCombinedDateTimeChange(event: any) {
        console.log('Combined date time change:', event);
        let formatted = '';
        if (event && event.target) {
            formatted = event.target.value;
        } else if (typeof event === 'string') {
            formatted = event;
        }

        // Parse DD/MM/YYYY HH:MM format
        const dateTimeRegex = /^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})$/;
        const match = formatted.match(dateTimeRegex);
        
        if (match) {
            const [, dd, mm, yyyy, hh, min] = match;
            // Update internal state with MM/DD/YYYY format
            this.dateString = `${mm}/${dd}/${yyyy}`;
            this.timeString = `${hh}:${min}:00`;
            
            // Emit in the expected format
            const newString = `${this.dateString} ${hh}:${min}`;
            this.valueChange.emit(newString);
            console.log('Combined picker emits:', newString);
        }
    }

    onEditClick() {
        console.log('Edit icon clicked, opening dialog');
        
        // Convert current value to ISO string for the dialog
        let isoValue = this.value;
        if (this.dateString && this.timeString) {
            const [mm, dd, yyyy] = this.dateString.split('/');
            const [hh, min] = this.timeString.split(':');
            // Don't add 'Z' suffix to treat as local time, not UTC
            const dateString = `${yyyy}-${mm}-${dd}T${hh}:${min}:00`;
            isoValue = dateString;
        }
        
        const dialogRef = this.dialog.open(DateTimeEditDialogComponent, {
            width: '500px',
            data: { dateTime: isoValue }
        });

        dialogRef.afterClosed().subscribe(result => {
            if (result) {
                console.log('Dialog result:', result);
                // Result is in "DD/MM/YYYY HH:MM" format
                this.onCombinedDateTimeChange(result);
            }
        });
    }
} 