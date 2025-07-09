import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../app-select/app-select.component';


@Component({
  selector: 'app-confirm-close-event-modal',
  templateUrl: './confirm-close-event-modal.component.html',
  styleUrls: ['./confirm-close-event-modal.component.css'],
  standalone: true,
  imports: [CommonModule, TranslateModule, MatIconModule, FormsModule, AppInputComponent, AppSelectComponent]
})
export class ConfirmCloseEventModalComponent {
  @Output() closeConfirmModal = new EventEmitter<void>();
  @Output() sendConfirmModal = new EventEmitter<void>();

  visitCode: string = '';
  procedureCode: string = '';
  payers: string[] = ['Kela', 'Patient'];
  selectedPayer: string = '';
  chooseService: string = '';
  serviceDuration: string = '';
  price: string = '';
  payer: string = '';

  onClose() {
    this.closeConfirmModal.emit();
  }

  onConfirm() {
    this.sendConfirmModal.emit();
  }
} 