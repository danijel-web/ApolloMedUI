import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { MatIconModule } from '@angular/material/icon';
import { dummyClientGroups, ClientGroup } from '../../../../utils/dummy';
import { TranslateModule } from '@ngx-translate/core';
@Component({
  selector: 'app-client-groups',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, AppSelectComponent, MatIconModule, TranslateModule],
  templateUrl: './client-groups.component.html',
  styleUrls: ['./client-groups.component.css']
})
export class ClientGroupsComponent {
  @Input() patient: any;
  searchTerm: string = '';
  selectedFilter: string = '';
  filterOptions = ['Insurance', 'Medical', 'Financial', 'Special', 'Other', 'All'];
  clientGroups: ClientGroup[] = dummyClientGroups;
  selectedGroup: ClientGroup | null = null;
  showAddGroupModal = false;
  editMode: boolean = false;
  editGroupId: number | null = null;
  newGroup = {
    groupName: '',
    category: '',
    startingDate: '',
    endingDate: '',
    status: 'Active',
    addedBy: '',
    notes: '',
    relatedServices: ''
  };
  groupShowError = {
    groupName: false,
    category: false,
    startingDate: false
  };

  selectGroup(group: ClientGroup): void {
    this.selectedGroup = group;
  }

  openAddGroupModal(edit: boolean = false): void {
    this.showAddGroupModal = true;
    if (edit && this.selectedGroup) {
      this.editMode = true;
      this.editGroupId = this.selectedGroup.id;
      this.newGroup = { ...this.selectedGroup };
      this.groupShowError = {
        groupName: false,
        category: false,
        startingDate: false
      };
    } else {
      this.editMode = false;
      this.editGroupId = null;
      this.newGroup = {
        groupName: '',
        category: '',
        startingDate: '',
        endingDate: '',
        status: 'Active',
        addedBy: '',
        notes: '',
        relatedServices: ''
      };
      this.groupShowError = {
        groupName: false,
        category: false,
        startingDate: false
      };
    }
  }

  closeAddGroupModal(): void {
    this.showAddGroupModal = false;
    this.editMode = false;
    this.editGroupId = null;
  }

  saveNewGroup(): void {
    console.log('saveNewGroup called', this.newGroup);
    const validName = /.+/.test(this.newGroup.groupName);
    const validCategory = /.+/.test(this.newGroup.category);
    const validStartingDate = /.+/.test(this.newGroup.startingDate);
    this.groupShowError.groupName = !validName;
    this.groupShowError.category = !validCategory;
    this.groupShowError.startingDate = !validStartingDate;
    if (!validName || !validCategory || !validStartingDate) {
      return;
    }
    if (this.editMode && this.editGroupId !== null) {
      // Edit existing group
      const idx = this.clientGroups.findIndex(g => g.id === this.editGroupId);
      if (idx !== -1) {
        this.clientGroups[idx] = {
          ...this.clientGroups[idx],
          ...this.newGroup,
          id: this.editGroupId,
          status: this.newGroup.status as 'Active' | 'Inactive',
          endingDate: this.newGroup.endingDate || null
        };
        this.selectedGroup = this.clientGroups[idx];
      }
    } else {
      // Add new group
      const nextId = this.clientGroups.length > 0 ? Math.max(...this.clientGroups.map(g => g.id)) + 1 : 1;
      this.clientGroups.push({
        id: nextId,
        ...this.newGroup,
        status: this.newGroup.status as 'Active' | 'Inactive',
        endingDate: this.newGroup.endingDate || null
      });
    }
    this.closeAddGroupModal();
  }

  removeSelectedGroup(): void {
    if (this.selectedGroup) {
      this.clientGroups = this.clientGroups.filter(g => g.id !== this.selectedGroup!.id);
      this.selectedGroup = null;
    }
  }

  onCategoryChange(value: string) {
    this.newGroup.category = value;
    if (value) {
      this.groupShowError.category = false;
    }
  }

  get filteredClientGroups(): ClientGroup[] {
    let groups = this.clientGroups;
    if (this.selectedFilter && this.selectedFilter.trim()) {
      const filter = this.selectedFilter.trim().toLowerCase();
      groups = groups.filter(group => group.category && group.category.toLowerCase().includes(filter === 'all' ? '' : filter));
    }
    if (this.searchTerm && this.searchTerm.trim()) {
      const term = this.searchTerm.trim().toLowerCase();
      groups = groups.filter(group =>
        (group.groupName && group.groupName.toLowerCase().includes(term)) ||
        (group.category && group.category.toLowerCase().includes(term)) ||
        (group.startingDate && group.startingDate.toLowerCase().includes(term)) ||
        (group.endingDate && group.endingDate.toLowerCase().includes(term)) ||
        (group.status && group.status.toLowerCase().includes(term))
      );
    }
    return groups;
  }
} 