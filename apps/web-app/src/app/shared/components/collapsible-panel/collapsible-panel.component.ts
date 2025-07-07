import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-collapsible-panel',
  standalone: true,
  imports: [
    MatIconModule,
    CommonModule,
    FormsModule,
    TranslateModule
  ],
  templateUrl: './collapsible-panel.component.html',
  styleUrls: ['./collapsible-panel.component.css']
})
export class CollapsiblePanelComponent {
  @Input() data: any;
  @Output() buttonClick = new EventEmitter<void>();
  expanded = false;

  toggle() {
    this.expanded = !this.expanded;
  }

  onButtonClick() {
    this.buttonClick.emit();
  }
} 