import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { AppDatePickerComponent } from '../app-date-picker/app-date-picker.component';
import { AppTimePickerComponent } from '../app-time-picker/app-time-picker.component';

export interface DateTimeDialogData {
  dateTime: string;
}

@Component({
  selector: 'app-date-time-edit-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    AppDatePickerComponent,
    AppTimePickerComponent
  ],
  template: `
    <h2 mat-dialog-title class="text-lg font-semibold mb-4">Edit Appointment Date & Time</h2>
    <mat-dialog-content class="!overflow-visible min-w-[400px] !max-h-none">
      <div class="flex flex-col gap-4 py-2">
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-gray-700">Date:</label>
          <app-date-picker
            class="w-full"
            [value]="dateValue"
            (valueChange)="onDateChange($event)"
            placeholder="Select date">
          </app-date-picker>
        </div>
        <div class="flex flex-col gap-2">
          <label class="text-sm font-medium text-gray-700">Time:</label>
          <app-time-picker
            class="w-full"
            [value]="timeValue"
            (valueChange)="onTimeChange($event)"
            placeholder="Select time">
          </app-time-picker>
        </div>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end" class="gap-2 mt-4">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="!isValid()">Save</button>
    </mat-dialog-actions>
  `
})
export class DateTimeEditDialogComponent {
  dateValue: string = '';
  timeValue: string = '';

  constructor(
    public dialogRef: MatDialogRef<DateTimeEditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DateTimeDialogData
  ) {
    this.initializeValues(data.dateTime);
  }

  private initializeValues(dateTime: string) {
    if (!dateTime) return;
    
    try {
      // Parse datetime string manually to avoid timezone conversion issues
      // Expected format: YYYY-MM-DDTHH:mm:ss
      const isoRegex = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/;
      const match = dateTime.match(isoRegex);
      
      if (match) {
        // Extract components from the string directly (as local time)
        const [, yyyy, mm, dd, hh, min] = match;
        
        this.dateValue = `${mm}/${dd}/${yyyy}`;
        this.timeValue = `${hh}:${min}:00`;
      }
    } catch (error) {
      console.error('Error parsing date:', error);
    }
  }

  onDateChange(value: string) {
    this.dateValue = value;
  }

  onTimeChange(value: string) {
    this.timeValue = value;
  }

  isValid(): boolean {
    return this.dateValue.length > 0 && this.timeValue.length > 0;
  }

  onCancel() {
    this.dialogRef.close();
  }

  onSave() {
    if (this.isValid()) {
      // Convert MM/DD/YYYY to DD/MM/YYYY format for consistency
      const [mm, dd, yyyy] = this.dateValue.split('/');
      const [hh, min] = this.timeValue.split(':');
      // Return in DD/MM/YYYY HH:MM format
      const result = `${dd}/${mm}/${yyyy} ${hh}:${min}`;
      this.dialogRef.close(result);
    }
  }
}

