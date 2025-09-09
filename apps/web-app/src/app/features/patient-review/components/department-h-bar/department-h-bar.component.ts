import { Component, Input, ViewChild, ElementRef, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
@Component({
    selector: 'app-department-h-bar',
    standalone: true,
    imports: [CommonModule, MatIconModule, TranslateModule],
    templateUrl: './department-h-bar.component.html',
    styleUrls: ['./department-h-bar.component.css']
})
export class DepartmentHBarComponent {
    @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef<HTMLDivElement>;
    @Input() specialties = [
        { code: 'YLE', name: 'GENERAL_MEDICINE', color: 'text-[var(--color-content_24)]' },
        { code: 'TYÖ', name: 'OCCUPATIONAL_HEALTH_CARE', color: 'text-[var(--color-content_24)]'},
        { code: 'SIS', name: 'INTERNAL_MEDICINE', color: 'text-[var(--color-content_24)]'},
        { code: 'KAR', name: 'CARDIOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'KEU', name: 'PULMONARY_DISEASES', color: 'text-[var(--color-content_24)]'},
        { code: 'NEU', name: 'NEUROLOGY', color: 'text-[var(--color-content_25)]'},
        { code: 'LAS', name: 'PEDIATRICS', color: 'text-[var(--color-content_26)]'},
        { code: 'NAI', name: 'GYNECOLOGY_AND_OBSTETRICS', color: 'text-[var(--color-content_27)]'},
        { code: 'SIL', name: 'OPHTHALMOLOGY', color: 'text-[var(--color-content_26)]'},
        { code: 'KNK', name: 'EAR_NOSE_AND_THROAT_DISEASES', color: 'text-[var(--color-content_28)]'},
        { code: 'FON', name: 'PHONIATRICS', color: 'text-[var(--color-content_28)]'},
        { code: 'IHO', name: 'DERMATOLOGY_AND_ALLERGLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'ONK', name: 'ONCOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'GER', name: 'GERIATRICS', color: 'text-[var(--color-content_24)]'},
        { code: 'PSY', name: 'PSYCHIATRY', color: 'text-[var(--color-content_29)]'},
        { code: 'KIR', name: 'SURGERY', color: 'text-[var(--color-content_30)]'},
        { code: 'NKIR', name: 'NEUROSURGERY', color: 'text-[var(--color-content_30)]'},
        { code: 'AKU', name: 'EMERGENCY_MEDICINE', color: 'text-[var(--color-content_31)]'},
        { code: 'ANE', name: 'ANESTHESIOLOGY_AND_INTENSIVE_CARE', color: 'text-[var(--color-content_31)]'},
        { code: 'KLF', name: 'CLINICAL_PHYSIOLOGY_AND_NUCLEAR_MEDICINE', color: 'text-[var(--color-content_24)]'},
        { code: 'KNF', name: 'CLINICAL_NEUROPHYSIOLOGY', color: 'text-[var(--color-content_25)]'},
        { code: 'PAT', name: 'PATHOLOGY', color: 'text-[var(--color-content_24)]'},
        { code: 'RAD', name: 'RADIOLOGY', color: 'text-[var(--color-content_32)]'},
        { code: 'PER', name: 'MEDICAL_GENETICS', color: 'text-[var(--color-content_24)]'},
        { code: 'OIK', name: 'FORENSIC_MEDICINE', color: 'text-[var(--color-content_31)]'}
    ];

    @Input() selectedCode: string | null = null;

    @Output() specialtyClick = new EventEmitter<string>();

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
        this.specialtyClick.emit(code);
    }
} 