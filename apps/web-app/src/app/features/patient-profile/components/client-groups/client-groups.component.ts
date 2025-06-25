import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { MatIconModule } from '@angular/material/icon';
import { dummyClientGroups, ClientGroup } from '../../../../utils/dummy';

@Component({
  selector: 'app-client-groups',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, AppSelectComponent, MatIconModule],
  templateUrl: './client-groups.component.html',
  styleUrls: ['./client-groups.component.css']
})
export class ClientGroupsComponent {
  @Input() patient: any;
  searchTerm: string = '';
  selectedFilter: string = '';
  filterOptions = ['Insurance', 'Medical', 'Financial', 'Special', 'Other'];
  clientGroups: ClientGroup[] = dummyClientGroups;
} 