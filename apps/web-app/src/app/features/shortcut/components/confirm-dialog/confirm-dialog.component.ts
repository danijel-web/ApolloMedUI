import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <div class="p-6 w-full">
      <h2 class="text-base md:text-lg xl:text-xl 2xl:text-xl 3xl:text-xl
leading-snug
font-medium text-[var(--ds-heading)] mb-4">Delete Shortcut</h2>
      <p class="text-[var(--ds-muted)] mb-6">Are you sure you want to delete this shortcut?</p>
      <div class="flex justify-end gap-2">
        <button mat-raised-button type="button" (click)="onCancel()"
          class="!bg-[var(--ds-gray-blue)] !rounded-lg !px-4 !py-2 !text-white cursor-pointer hover:!bg-[var(--ds-gray-blue-hover)]">
          <p class="py-1">Cancel</p>
        </button>
        <button mat-raised-button color="warn" type="button"
          class="!bg-[var(--ds-danger)] !rounded-lg !px-4 !py-2 !text-white cursor-pointer hover:opacity-90"
          (click)="onConfirm()">
          <p class="py-1">Delete</p>
        </button>
      </div>
    </div>
  `,
  styles: []
})
export class ConfirmDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { shortcutName: string }
  ) {}

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
} 