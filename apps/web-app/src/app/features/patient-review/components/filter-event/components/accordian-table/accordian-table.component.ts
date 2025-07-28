import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { VisitNoteComponent } from '../visit-note/visit-note.component';
import { ImageComponent } from '../image/image.component';
import { LaboratoryComponent } from '../laboratory/laboratory.component';

@Component({
  selector: 'app-accordian-table',
  standalone: true,
  imports: [CommonModule, MatIconModule, TranslateModule, VisitNoteComponent, ImageComponent, LaboratoryComponent],
  templateUrl: './accordian-table.component.html',
  styleUrls: ['./accordian-table.component.css']
})
export class AccordianTableComponent {
  @Input() data: any[] = [];
  @Input() expandedIndexes: number[] = [];
  @Output() expandedIndexesChange = new EventEmitter<number[]>();
  constructor() {
    // console.log("tableData", this.data);
  }

  toggleRow(index: number) {
    const idx = this.expandedIndexes.indexOf(index);
    let newIndexes = [...this.expandedIndexes];
    if (idx > -1) {
      newIndexes.splice(idx, 1);
    } else {
      newIndexes.push(index);
    }
    this.expandedIndexesChange.emit(newIndexes);
  }

} 