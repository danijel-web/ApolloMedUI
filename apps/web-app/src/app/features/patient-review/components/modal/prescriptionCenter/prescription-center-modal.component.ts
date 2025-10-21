import { Component, Input, Output, EventEmitter, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CollapsiblePanelComponent } from '../../../../../shared/components/collapsible-panel/collapsible-panel.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-prescription-center-modal',
  standalone: true,
  imports: [CommonModule, MatIconModule, CollapsiblePanelComponent, TranslateModule],
  templateUrl: './prescription-center-modal.component.html',
  styleUrls: ['./prescription-center-modal.component.css']
})
export class PrescriptionCenterModalComponent {
  @Input() prescriptions: any[] = [];
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
