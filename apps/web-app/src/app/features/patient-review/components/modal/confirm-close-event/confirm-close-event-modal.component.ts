import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../app-select/app-select.component';
import { dummyWorkList, dummyDraftData } from '../../../../../utils/dummy';
import { Router } from '@angular/router';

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
  @Input() eventId: string;

  constructor(private router: Router) {}

  visitCode: string = '';
  procedureCode: string = '';
  payers: string[] = ['Kela', 'Patient'];
  selectedPayer: string = '';
  chooseService: string = '';
  serviceDuration: string = '';
  price: string = '';
  payer: string = '';

  visitCodeError = false;
  procedureCodeError = false;
  selectedPayerError = false;
  chooseServiceError = false;
  serviceDurationError = false;
  priceError = false;
  payerError = false;

  onClose() {
    this.closeConfirmModal.emit();
  }

  onConfirm() {
    this.visitCodeError = !this.visitCode;
    this.procedureCodeError = !this.procedureCode;
    this.selectedPayerError = !this.selectedPayer;
    this.chooseServiceError = !this.chooseService;
    this.serviceDurationError = !this.serviceDuration;
    this.priceError = !this.price;
    this.payerError = !this.payer;

    if (
      this.visitCodeError ||
      this.procedureCodeError ||
      this.selectedPayerError ||
      this.chooseServiceError ||
      this.serviceDurationError ||
      this.priceError ||
      this.payerError
    ) {
      return;
    }

    console.log("save action go")
    // Remove from dummyWorkList
    const workListIndex = dummyWorkList.findIndex(w => w.appointmentId === this.eventId);
    if (workListIndex !== -1) {
      dummyWorkList.splice(workListIndex, 1);
    }
    // Remove from dummyDraftData
    const draftIndex = dummyDraftData.findIndex(d => d.draftId === this.eventId);
    if (draftIndex !== -1) {
      dummyDraftData.splice(draftIndex, 1);
    }
    this.sendConfirmModal.emit();

    setTimeout(() => {
      this.router.navigate(['/home']);
    }, 1000);
  }
} 