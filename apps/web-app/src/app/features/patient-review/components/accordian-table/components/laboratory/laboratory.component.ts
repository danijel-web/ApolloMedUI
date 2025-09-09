import { Component, Input, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBarComponent } from '../../../../../../shared/components/progress-bar/progress-bar.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-laboratory',
  standalone: true,
  imports: [CommonModule, ProgressBarComponent, TranslateModule],
  templateUrl: './laboratory.component.html',
  styleUrls: ['./laboratory.component.css']
})
export class LaboratoryComponent implements OnInit {
  @Input() row: any;
  screenWidth: number;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
  }
} 