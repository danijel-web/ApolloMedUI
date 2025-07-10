import { Component} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-travel-reimbursement-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './travel-reimbursement-form.component.html',
  styleUrls: ['./travel-reimbursement-form.component.css']
})
export class TravelReimbursementFormComponent {} 