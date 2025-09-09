import { Component, Input, Output, EventEmitter, OnInit, HostListener } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { CollapsiblePanelComponent } from '../../../../../shared/components/collapsible-panel/collapsible-panel.component';


@Component({
  selector: 'app-retrieve-medications-modal',
  standalone: true,
  templateUrl: './retrieve-medications-modal.component.html',
  styleUrls: [],
  imports: [
    MatIconModule,
    CommonModule,
    FormsModule,
    TranslateModule,
    CollapsiblePanelComponent
  ]
})
export class RetrieveMedicationsModalComponent {
  @Input() data: any;
  @Input() patient: any;
  @Output() close = new EventEmitter<void>();

  screenWidth: number;

  isCompare = false;

  @HostListener('window:resize', ['$event'])
onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
}

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }

  onClose() {
    this.close.emit();
    this.isCompare = false;
  }
}
