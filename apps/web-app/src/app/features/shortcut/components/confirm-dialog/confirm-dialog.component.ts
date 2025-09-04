import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule],
  template: `
    <div class="p-[var(--p_24)] w-full">
      <h2 class="2xl:!text-[20px] xl:!text-[18px] lg:!text-[16px] md:!text-[14px] sm:!text-[12px] !text-[10.5px]
2xl:!leading-[27px] xl:!leading-[24.5px] lg:!leading-[21.5px] md:!leading-[19px] sm:!leading-[16px] !leading-[14px] 
font-[var(--font_medium)] text-[var(--color-content_98)] mb-[var(--mb_16)]">Delete Shortcut</h2>
      <p class="text-[var(--color-content_96)] mb-[var(--mb_24)]">Are you sure you want to delete this shortcut?</p>
      <div class="flex justify-end gap-[var(--gap_8)]">
        <button mat-raised-button type="button" (click)="onCancel()"
          class="!bg-[var(--color-content_75)] !rounded-rounded-[var(--rounded_10)] !px-[var(--px_16)] !py-[var(--py_8)] !text-[var(--color-content_73)] cursor-pointer hover:!bg-[var(--color-content_62)]">
          <p class="py-[var(--py_4)]">Cancel</p>
        </button>
        <button mat-raised-button color="warn" type="button"
          class="!bg-[var(--color-content_63)] !rounded-rounded-[var(--rounded_10)] !px-[var(--px_16)] !py-[var(--py_8)] !text-[var(--color-content_73)] cursor-pointer hover:!bg-[var(--color-content_64)]"
          (click)="onConfirm()">
          <p class="py-[var(--py_4)]">Delete</p>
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