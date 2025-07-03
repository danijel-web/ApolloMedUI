import { Component, Output, EventEmitter } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-create-certificate',
  standalone: true,
  imports: [MatIconModule, CommonModule, FormsModule],
  templateUrl: './create-certificate.component.html',
  styleUrls: ['./create-certificate.component.css']
})
export class CreateCertificateComponent {
  @Output() openRightSidebar = new EventEmitter<string>();
  showMore = false;

  openRightSidebarEvent(event: string) {
    this.openRightSidebar.emit(event);
  } 

}