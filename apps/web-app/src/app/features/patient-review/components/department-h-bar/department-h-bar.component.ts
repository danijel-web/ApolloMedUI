import { Component, Input, ViewChild, ElementRef } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-department-h-bar',
    standalone: true,
    imports: [CommonModule, MatIconModule],
    templateUrl: './department-h-bar.component.html',
    styleUrls: ['./department-h-bar.component.css']
})
export class DepartmentHBarComponent {
    @ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef<HTMLDivElement>;
    @Input() specialties = [
        { code: 'SIL', name: 'Silmataudit', color: 'text-blue-200', accent: 'text-blue-400' },
        { code: 'KNK', name: 'Korva-, nenä- ja kurkkutaudit', color: 'text-yellow-600', accent: 'text-yellow-400' },
        { code: 'FON', name: 'Foniatria', color: 'text-yellow-500', accent: 'text-yellow-400' },
        { code: 'IHO', name: 'Ihotauit ja allergologia', color: 'text-yellow-600', accent: 'text-yellow-400' },
        { code: 'ONK', name: 'Syöpätaudit', color: 'text-yellow-500', accent: 'text-yellow-400' },
        { code: 'GER', name: 'Geriatria', color: 'text-yellow-600', accent: 'text-yellow-400' },
        // { code: 'PSY', name: 'Psykiatria', color: 'text-gray-400', accent: 'text-gray-400' },
        // { code: 'KIR', name: 'Kirurgia', color: 'text-gray-400', accent: 'text-gray-400' },
        // { code: 'NKIR', name: 'Neurokirurgia', color: 'text-gray-400', accent: 'text-gray-400' },
        // { code: 'AKI', name: 'Akuutitilanteet', color: 'text-red-200', accent: 'text-red-400' }
    ];

    scrollBy(offset: number, duration = 400) {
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
} 