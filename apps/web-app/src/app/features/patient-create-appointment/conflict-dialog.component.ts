import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

export interface ConflictDialogData {
  title: string;
  message: string;
}

@Component({
  selector: 'app-conflict-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule
  ],
  template: `
    <div class="conflict-dialog">
      <h2 mat-dialog-title>{{ data.title }}</h2>
      <mat-dialog-content>
        <p>{{ data.message }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button (click)="onCancel()">Cancel</button>
        <button mat-button color="primary" (click)="onChange()">Choose Different Time</button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .conflict-dialog {
      padding: 20px;
    }
    .conflict-dialog h2 {
      margin: 0 0 16px 0;
      color: #d32f2f;
    }
    .conflict-dialog p {
      margin: 0 0 20px 0;
      line-height: 1.5;
    }
  `]
})
export class ConflictDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConflictDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConflictDialogData
  ) {}

  onCancel(): void {
    this.dialogRef.close('cancel');
  }

  onChange(): void {
    this.dialogRef.close('change');
  }
}
