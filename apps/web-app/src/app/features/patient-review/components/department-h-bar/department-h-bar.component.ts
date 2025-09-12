import { Component, Input, ViewChild, ElementRef, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService, Specialty } from '../../../../services/patient/patient.service';
import { Subject, takeUntil, catchError, of } from 'rxjs';
@Component({
    selector: 'app-department-h-bar',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslateModule],
    templateUrl: './department-h-bar.component.html',
    styleUrls: ['./department-h-bar.component.css']
})
export class DepartmentHBarComponent implements OnInit, OnDestroy {
    @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef<HTMLDivElement>;
    
    specialties: Specialty[] = [];
    isLoading: boolean = false;
    error: string | null = null;
    private destroy$ = new Subject<void>();

    @Input() selectedCode: string | null = null;

    @Output() specialtyClick = new EventEmitter<string>();

    constructor(private patientService: PatientService) {}

    ngOnInit(): void {
        this.loadSpecialties();
    }

    ngOnDestroy(): void {
        this.destroy$.next();
        this.destroy$.complete();
    }

    private loadSpecialties(): void {
        this.isLoading = true;
        this.error = null;

        this.patientService.getSpecialties()
            .pipe(
                takeUntil(this.destroy$),
                catchError(error => {
                    console.error('Error loading specialties:', error);
                    this.error = 'Failed to load specialties. Please try again later.';
                    return of([]);
                })
            )
            .subscribe({
                next: (specialties) => {
                    this.specialties = specialties.filter(s => s.isActive).map(specialty => ({
                        ...specialty,
                        specialtyColor: this.mapColorToCssClass(specialty.specialtyColor)
                    }));
                    this.isLoading = false;
                },
                error: (error) => {
                    console.error('Error loading specialties:', error);
                    this.error = 'Failed to load specialties. Please try again later.';
                    this.isLoading = false;
                }
            });
    }

    private mapColorToCssClass(backendColor: string | undefined | null): string {
        // Handle null, undefined, or empty color values
        if (!backendColor || backendColor.trim() === '') {
            return 'text-[var(--color-content_24)]';
        }

        // Map backend color values to frontend CSS classes
        const colorMap: { [key: string]: string } = {
            'content_24': 'text-[var(--color-content_24)]',
            'content_25': 'text-[var(--color-content_25)]',
            'content_26': 'text-[var(--color-content_26)]',
            'content_27': 'text-[var(--color-content_27)]',
            'content_28': 'text-[var(--color-content_28)]',
            'content_29': 'text-[var(--color-content_29)]',
            'content_30': 'text-[var(--color-content_30)]',
            'content_31': 'text-[var(--color-content_31)]',
            'content_32': 'text-[var(--color-content_32)]',
            // Add more mappings as needed
        };

        // If the backend color is already a CSS class, return it as is
        if (backendColor.startsWith('text-[var(--color-')) {
            return backendColor;
        }

        // If it's a color reference like 'content_24', map it to the CSS class
        if (colorMap[backendColor]) {
            return colorMap[backendColor];
        }

        // Default fallback color
        return 'text-[var(--color-content_24)]';
    }

    // --- Drag-to-scroll for specialties scroll container ---
    private isDragging = false;
    private dragStartX = 0;
    private scrollStart = 0;

    onScrollContainerMouseDown(event: MouseEvent) {
        if (event.button !== 0) return;
        this.isDragging = true;
        this.dragStartX = event.clientX;
        const el = this.getScrollContainerElement();
        if (el) {
            this.scrollStart = el.scrollLeft;
            document.body.style.userSelect = 'none';
            el.classList.add('dragging');
        }
    }

    onScrollContainerMouseMove(event: MouseEvent) {
        if (!this.isDragging) return;
        const el = this.getScrollContainerElement();
        if (el) {
            const deltaX = event.clientX - this.dragStartX;
            el.scrollLeft = this.scrollStart - deltaX;
        }
    }

    onScrollContainerMouseUp(event: MouseEvent) {
        if (this.isDragging) {
            this.isDragging = false;
            document.body.style.userSelect = '';
            const el = this.getScrollContainerElement();
            if (el) {
                el.classList.remove('dragging');
            }
        }
    }

    private getScrollContainerElement(): HTMLElement | null {
        return document.querySelector('.department-h-bar-scrollable') as HTMLElement;
    }

    scrollBy(offset: number, duration = 100) {
        const container = this.scrollContainer.nativeElement;
        const start = container.scrollLeft;
        const end = start + offset;
        const change = end - start;
        const startTime = performance.now();

        const animateScroll = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1); // between 0 and 1
            container.scrollLeft = start + change * progress;
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            }
        };

        requestAnimationFrame(animateScroll);
    }

  onSpecialtyClick(code: string) {
    // Add visual feedback for Cardiology selection
    if (code === 'KAR') {
      console.log('Cardiology department selected - showing specialized view');
    }
    this.specialtyClick.emit(code);
  }
} 