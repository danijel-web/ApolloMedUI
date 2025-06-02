import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
	selector: 'app-sort-button',
	standalone: true,
	imports: [MatButtonModule, MatIconModule, CommonModule],
	templateUrl: './sort-button.component.html',
	styleUrls: ['./sort-button.component.css']
})
export class SortButtonComponent {
	@Input() label: string = '';
	@Input() direction: 'asc' | 'desc' | null = null; // Parent controls this
	@Input() sortKey: string = '';                    // Unique key for this sort
	@Output() sortChange = new EventEmitter<{ sortKey: string, direction: 'asc' | 'desc' | null }>();

	toggleDirection() {
		let newDirection: 'asc' | 'desc' | null;
		if (this.direction === null) {
			newDirection = 'asc';
		} else {
			newDirection = this.direction === 'asc' ? 'desc' : 'asc';
		}
		console.log(`Sort direction for "${this.label}":`, newDirection);
		this.sortChange.emit({ sortKey: this.sortKey, direction: newDirection });
	}
} 