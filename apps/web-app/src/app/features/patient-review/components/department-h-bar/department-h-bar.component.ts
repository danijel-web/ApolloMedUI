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
        { code: 'YLE', name: 'GENERAL_MEDICINE', color: 'text-[#FFA500]' },
        { code: 'TYÖ', name: 'OCCUPATIONAL_HEALTH_CARE', color: 'text-[#FFA500]'},
        { code: 'SIS', name: 'INTERNAL_MEDICINE', color: 'text-[#FFA500]'},
        { code: 'KAR', name: 'CARDIOLOGY', color: 'text-[#FFA500]'},
        { code: 'KEU', name: 'PULMONARY_DISEASES', color: 'text-[#FFA500]'},
        { code: 'NEU', name: 'NEUROLOGY', color: 'text-[#4CAF50]'},
        { code: 'LAS', name: 'PEDIATRICS', color: 'text-[#5B9BD5]'},
        { code: 'NAI', name: 'GYNECOLOGY_AND_OBSTETRICS', color: 'text-[#F7A8B8]'},
        { code: 'SIL', name: 'OPHTHALMOLOGY', color: 'text-[#5B9BD5]'},
        { code: 'KNK', name: 'EAR_NOSE_AND_THROAT_DISEASES', color: 'text-[#F1C40F]'},
        { code: 'FON', name: 'PHONIATRICS', color: 'text-[#F1C40F]'},
        { code: 'IHO', name: 'DERMATOLOGY_AND_ALLERGLOGY', color: 'text-[#FFA500]'},
        { code: 'ONK', name: 'ONCOLOGY', color: 'text-[#FFA500]'},
        { code: 'GER', name: 'GERIATRICS', color: 'text-[#FFA500]'},
        { code: 'PSY', name: 'PSYCHIATRY', color: 'text-[#7F8C8D]'},
        { code: 'KIR', name: 'SURGERY', color: 'text-[#8E735B]'},
        { code: 'NKIR', name: 'NEUROSURGERY', color: 'text-[#8E735B]'},
        { code: 'AKU', name: 'EMERGENCY_MEDICINE', color: 'text-[#E74C3C]'},
        { code: 'ANE', name: 'ANESTHESIOLOGY_AND_INTENSIVE_CARE', color: 'text-[#E74C3C]'},
        { code: 'KLF', name: 'CLINICAL_PHYSIOLOGY_AND_NUCLEAR_MEDICINE', color: 'text-[#FFA500]'},
        { code: 'KNF', name: 'CLINICAL_NEUROPHYSIOLOGY', color: 'text-[#4CAF50]'},
        { code: 'PAT', name: 'PATHOLOGY', color: 'text-[#FFA500]'},
        { code: 'RAD', name: 'RADIOLOGY', color: 'text-[#2ECC71]'},
        { code: 'PER', name: 'MEDICAL_GENETICS', color: 'text-[#FFA500]'},
        { code: 'OIK', name: 'FORENSIC_MEDICINE', color: 'text-[#E74C3C]'}
    ];

    @Input() selectedCode: string | null = null;

    @Output() specialtyClick = new EventEmitter<string>();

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