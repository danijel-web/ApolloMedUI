import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  templateUrl: './progress-bar.component.html',
  styleUrls: ['./progress-bar.component.css']
})
export class ProgressBarComponent {
  @Input() progress: number = 0; // 0 to 100
  @Output() progressChange = new EventEmitter<number>();

  private dragging = false;

  onThumbMouseDown(event: MouseEvent) {
    event.preventDefault();
    this.dragging = true;
    window.addEventListener('mousemove', this.onMouseMove);
    window.addEventListener('mouseup', this.onMouseUp);
  }

  onMouseMove = (event: MouseEvent) => {
    if (!this.dragging) return;
    this.updateProgressFromEvent(event.clientX);
  };

  onMouseUp = () => {
    this.dragging = false;
    window.removeEventListener('mousemove', this.onMouseMove);
    window.removeEventListener('mouseup', this.onMouseUp);
  };

  onThumbTouchStart(event: TouchEvent) {
    event.preventDefault();
    this.dragging = true;
    window.addEventListener('touchmove', this.onTouchMove);
    window.addEventListener('touchend', this.onTouchEnd);
  }

  onTouchMove = (event: TouchEvent) => {
    if (!this.dragging) return;
    if (event.touches.length > 0) {
      this.updateProgressFromEvent(event.touches[0].clientX);
    }
  };

  onTouchEnd = () => {
    this.dragging = false;
    window.removeEventListener('touchmove', this.onTouchMove);
    window.removeEventListener('touchend', this.onTouchEnd);
  };

  private updateProgressFromEvent(clientX: number) {
    const bar = document.querySelector('.progress-bar-container') as HTMLElement;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    let percent = ((clientX - rect.left) / rect.width) * 100;
    percent = Math.max(0, Math.min(100, percent));
    this.progress = percent;
    this.progressChange.emit(this.progress);
  }
} 