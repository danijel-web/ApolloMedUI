import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-image-picker',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './app-image-picker.component.html',
  styleUrls: ['./app-image-picker.component.css']
})
export class AppImagePickerComponent {
  @Input() imageUrl: string | null = null;
  @Input() placeholder: string = 'Select Image';
  @Input() disabled: boolean = false;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() shape: 'circle' | 'square' | 'rounded' = 'circle';
  
  @Output() imageSelected = new EventEmitter<File>();
  @Output() imageRemoved = new EventEmitter<void>();

  previewUrl: string | null = null;
  isDragOver = false;
  uniqueId: string;

  constructor() {
    this.uniqueId = 'image-picker-' + Math.random().toString(36).substr(2, 9);
  }

  get containerClasses(): string {
    const sizeClasses = {
      small: 'w-16 h-16',
      medium: 'w-20 h-20',
      large: 'w-24 h-24'
    };

    const shapeClasses = {
      circle: 'rounded-full',
      square: 'rounded-none',
      rounded: 'rounded-lg'
    };

    return `${sizeClasses[this.size]} ${shapeClasses[this.shape]}`;
  }

  get imageClasses(): string {
    const shapeClasses = {
      circle: 'rounded-full object-cover',
      square: 'rounded-none object-cover',
      rounded: 'rounded-lg object-cover'
    };

    return `${shapeClasses[this.shape]} w-full h-full`;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      console.log('File selected:', file.name, file.type, file.size);
      this.handleFile(file);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      const file = event.dataTransfer.files[0];
      this.handleFile(file);
    }
  }

  private handleFile(file: File): void {
    if (!file.type.startsWith('image/')) {
      console.error('Selected file is not an image');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
      console.log('Image preview URL set:', this.previewUrl);
    };
    reader.onerror = (e) => {
      console.error('Error reading file:', e);
    };
    reader.readAsDataURL(file);

    this.imageSelected.emit(file);
  }

  removeImage(): void {
    this.previewUrl = null;
    this.imageRemoved.emit();
  }

  get displayImage(): string | null {
    return this.previewUrl || this.imageUrl;
  }

  get hasImage(): boolean {
    return !!(this.previewUrl || this.imageUrl);
  }

  // Debug method to help troubleshoot
  debugState(): void {
    console.log('Image Picker State:', {
      imageUrl: this.imageUrl,
      previewUrl: this.previewUrl,
      displayImage: this.displayImage,
      hasImage: this.hasImage
    });
  }
}