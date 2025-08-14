import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../../../shared/components/app-input/app-input.component';
import { AppSelectComponent } from '../../../patient-review/components/app-select/app-select.component';
import { MatIconModule } from '@angular/material/icon';
import { TranslateModule } from '@ngx-translate/core';
import { PatientService } from '../../../../services/patient/patient.service';
import { NotificationService } from '@shared/services/notification.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-client-groups',
  standalone: true,
  imports: [CommonModule, FormsModule, AppInputComponent, AppSelectComponent, MatIconModule, TranslateModule, MatProgressSpinnerModule],
  templateUrl: './client-groups.component.html',
  styleUrls: ['./client-groups.component.css']
})
export class ClientGroupsComponent {
  constructor(
    private patientService: PatientService,
    private notificationService: NotificationService
  ) {}

  error: string | null = null;
  isLoading: boolean = false;

  @Input() patient: any;
  searchTerm: string = '';
  selectedFilter: string = '';
  filterOptions = ['Insurance', 'Medical', 'Financial', 'Special', 'Other', 'All'];
  clientGroups: any[] = [];
  selectedGroup: any | null = null;
  showAddGroupModal = false;
  editMode: boolean = false;
  editGroupId: number | null = null;
  newGroup = {
    groupName: '',
    category: '',
    addedBy: '',
    notes: '',
    relatedServices: '',
    startDate: '',
    endDate: '',
    status: 'Active',
  };
  groupShowError = {
    groupName: false,
    category: false,
    startDate: false,
    endDate: false,
    status: false,
    relatedServices: false,
    notes: false,
    addedBy: false,
  };

  startDateErrorMessage: string = '';
  endDateErrorMessage: string = '';
  datePattern = /^\d{4}-\d{2}-\d{2}$/;
  ngOnInit(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientClientGroups(this.patient.id).subscribe({
      next: (data) => {
        console.log("client-groups-data", data.data);
        this.clientGroups = data.data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading client groups information:', error);
        this.error = 'Failed to load client groups information. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  selectGroup(group: any): void {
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
        startDate: false,
        endDate: false,
        status: false,
        relatedServices: false,
        notes: false,
        addedBy: false,
      };
    } else {
      this.editMode = false;
      this.editGroupId = null;
      this.newGroup = {
        groupName: '',
        category: '',
        startDate: '',
        endDate: '',
        status: 'Active',
        addedBy: '',
        notes: '',
        relatedServices: ''
      };
      this.groupShowError = {
        groupName: false,
        category: false,
        startDate: false,
        endDate: false,
        status: false,
        relatedServices: false,
        notes: false,
        addedBy: false,
      };
    }
  }

  closeAddGroupModal(): void {
    this.showAddGroupModal = false;
    this.editMode = false;
    this.editGroupId = null;
  }

  isValidDate(input: string) {
    const date = new Date(input);
    return !isNaN(date.getTime());
  }


  saveNewGroup(): void {
    const validName = /.+/.test(this.newGroup.groupName);
    const validCategory = /.+/.test(this.newGroup.category);

    const validStatus = /.+/.test(this.newGroup.status);
    const validRelatedServices = /.+/.test(this.newGroup.relatedServices);
    const validNotes = /.+/.test(this.newGroup.notes);
    const validAddedBy = /.+/.test(this.newGroup.addedBy);

    // Start date validation
    const startDateValue = this.newGroup['startDate'] || '';
    let validStartDate = true;
    if (!startDateValue) {
      this.groupShowError.startDate = true;
      this.startDateErrorMessage = 'STARTING_DATE_IS_REQUIRED';
      validStartDate = false;
    } else if (!this.isValidDate(startDateValue)) {
      this.groupShowError.startDate = true;
      this.startDateErrorMessage = 'INVALID_INPUT';
      validStartDate = false;
    } else {
      this.groupShowError.startDate = false;
      this.startDateErrorMessage = '';
      validStartDate = true;
    }

    // End date validation
    const endDateValue = this.newGroup['endDate'] || '';
    let validEndDate = true;
    if (!endDateValue) {
      this.groupShowError.endDate = true;
      this.endDateErrorMessage = 'ENDING_DATE_IS_REQUIRED';
      validEndDate = false;
    } else if (!this.isValidDate(endDateValue)) {
      this.groupShowError.endDate = true;
      this.endDateErrorMessage = 'INVALID_INPUT';  
      validEndDate = false;
    } else {
      this.groupShowError.endDate = false;
      this.endDateErrorMessage = '';
      validEndDate = true;
    }

    this.groupShowError.groupName = !validName;
    this.groupShowError.category = !validCategory;
    this.groupShowError.startDate = !validStartDate;
    this.groupShowError.endDate = !validEndDate;
    this.groupShowError.status = !validStatus;
    this.groupShowError.relatedServices = !validRelatedServices;
    this.groupShowError.notes = !validNotes;
    this.groupShowError.addedBy = !validAddedBy;
    if (!validName || !validCategory || !validStartDate || !validEndDate || !validStatus || !validRelatedServices || !validNotes || !validAddedBy) {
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
          endDate: this.newGroup.endDate || null
        };
        this.selectedGroup = this.clientGroups[idx];
      }
    } else {
      let temp = {
        groupName: this.newGroup.groupName,
        category: this.newGroup.category
      }

      this.patientService.getClientGroupId(temp).subscribe({
        next: (data) => {
          console.log("client-groups-id", data.data.clientGroupId);
          this.clientGroups.push({
            patientId: this.patient.id,
            clientGroupId: data.data.clientGroupId,
            ...this.newGroup
          });
        },
        error: (error) => {
          console.error('Error getting client groups id:', error);
          this.error = 'Failed to get client groups id. Please try again later.';
        }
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

  get filteredClientGroups(): any[] {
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
        (group.startDate && group.startDate.toLowerCase().includes(term)) ||
        (group.endDate && group.endDate.toLowerCase().includes(term)) ||
        (group.status && group.status.toLowerCase().includes(term))
      );
    }
    return groups;
  }

  save(): void {
    console.log("client-groups-data", this.clientGroups);
    this.patientService.savePatientClientGroups(this.clientGroups).subscribe({
      next: (data) => {
        console.log("client-groups-data", data);
        this.notificationService.showSuccess('Client groups saved successfully');
      },
      error: (error) => {
        console.error('Error saving client groups information:', error);
        this.error = 'Failed to save client groups information. Please try again later.';
      }
    });
  }
} 