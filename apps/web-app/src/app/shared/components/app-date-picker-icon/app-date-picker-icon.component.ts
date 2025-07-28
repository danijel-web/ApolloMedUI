import { Component, EventEmitter, Input, Output, ViewChild, OnChanges, SimpleChanges } from '@angular/core';
import { MatDatepicker, MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppInputComponent } from '../app-input/app-input.component';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
    selector: 'app-date-picker-icon',
    standalone: true,
    imports: [MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule, FormsModule, AppInputComponent, ReactiveFormsModule, MatNativeDateModule],
    templateUrl: './app-date-picker-icon.component.html',
    styleUrls: ['./app-date-picker-icon.component.css']
})
export class AppDatePickerIconComponent implements OnChanges {
    @Input() value: string = '';
    @Input() disabled: boolean = false;
    @Input() placeholder: string = 'MM/DD/YYYY';
    @Output() valueChange = new EventEmitter<string>();

    @ViewChild('datePicker') datePicker!: MatDatepicker<Date>;
    dateString: string = '';
    date: Date = new Date();

    ngOnChanges(changes: SimpleChanges) {
        if (changes['value'] && changes['value'].currentValue) {
            this.initializeDate(changes['value'].currentValue);
        }
    }

    private initializeDate(value: string) {
        try {
            const date = new Date(value);
            if (!isNaN(date.getTime())) {
                this.date = date;
                const mm = String(date.getMonth() + 1).padStart(2, '0');
                const dd = String(date.getDate()).padStart(2, '0');
                const yyyy = date.getFullYear();
                this.dateString = `${mm}/${dd}/${yyyy}`;
            }
        } catch (error) {
            console.error('Error initializing date:', error);
        }
    }

    get stringDateValue(): string {
        return this.dateString;
    }

    get month(): string {
      return this.date ? this.date.toLocaleString('default', { month: 'long' }) : '';
    }

    get startDay(): string {
      return this.date ? this.date.getDate().toString() : '';
    }

    get endDay(): string {
      return this.date ? this.date.getDate().toString() : '';
    }

    onValueChange(val: any) {
        const date = new Date(val);
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        const yyyy = date.getFullYear();
        const formatted = `${mm}/${dd}/${yyyy}`;
        this.dateString = formatted;
        this.valueChange.emit(formatted);
    }

    onDateChange(event: any) {
        let formatted = '';
        if (event instanceof Date && !isNaN(event.getTime())) {
            const mm = String(event.getMonth() + 1).padStart(2, '0');
            const dd = String(event.getDate()).padStart(2, '0');
            const yyyy = event.getFullYear();
            formatted = `${mm}/${dd}/${yyyy}`;
        } else if (event && event.target) {
            formatted = event.target.value;
        } else if (typeof event === 'string') {
            formatted = event;
        }
        this.valueChange.emit(formatted);
        this.dateString = formatted;
    }

    onDateSuffixClick() {
        this.datePicker.open();
    }
} 
export class DatepickerCustomIconExample {}