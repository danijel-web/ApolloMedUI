import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-visit-note',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './visit-note.component.html',
  styleUrls: ['./visit-note.component.css']
})
export class VisitNoteComponent {
  @Input() row: any;
} 