import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { DiagnosisInfoComponent } from './components/diagnosis-info/diagnosis-info.component';
import { DepartmentHBarComponent } from './components/department-h-bar/department-h-bar.component';
import { FormsModule } from '@angular/forms';
import { AppSelectComponent } from './components/app-select/app-select.component';
import { ExpandToggleButtonComponent } from './components/expand-toggle-button/expand-toggle-button.component';
import { AccordianTableComponent } from './components/accordian-table/accordian-table.component';


@Component({
  selector: 'app-patient-review',
  standalone: true,
  imports: [
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatChipsModule,
    MatMenuModule,
    MatDividerModule,
    MatTableModule,
    DiagnosisInfoComponent,
    DepartmentHBarComponent,
    FormsModule,
    AppSelectComponent,
    ExpandToggleButtonComponent,
    AccordianTableComponent
  ],
  templateUrl: './patient-review.component.html',
  styleUrls: ['./patient-review.component.css']
})
export class PatientReviewComponent implements OnInit {
  patientID: string | null = null;
  public searchTerm: string = '';
  filters = ['Laboratoriotulokset', 'Kuvantamislausunnot', 'Lääkelista', 'Lähetteet', 'Toimenpiteet', 'Loppuarviot'];
  activeFilters = ['Laboratoriotulokset', 'Kuvantamislausunnot'];
  myTableData = [
    {
      doctor: 'Dr. Marja Lahtinen',
      type: 'Käyntiteksti',
      department: 'Kardiologia (KAR)',
      date: '2024-09-15',
      details: 'Row 1 details...'
    },
    {
      doctor: 'Dr. Jari Rautio',
      type: 'Käyntiteksti',
      department: 'Neurologia (NEU)',
      date: '2024-08-30',
      details: 'Row 2 details...'
    },
    // ...more rows
  ];
  events = [
    {
      doctor: 'Dr. Marja Lahtinen',
      type: 'Käyntiteksti',
      department: 'Kardiologia (KAR)',
      date: '09/15/2024'
    },
    {
      doctor: 'Dr. Jari Rautio',
      type: 'Käyntiteksti',
      department: 'Neurologia (NEU)',
      date: '08/30/2024'
    },
    {
      doctor: 'Dr. Sari Nieminen',
      type: 'Laboratoriolähete',
      department: 'Syöpätaudit (ONK)',
      date: '07/20/2024'
    },
    {
      doctor: 'Dr. Pekka Salonen',
      type: 'Kuvantaminen',
      department: 'Radiologia (RAD)',
      date: '06/05/2024'
    },
    {
      doctor: 'Dr. Helena Virtanen',
      type: 'Laboratoriolähete',
      department: 'Kirurgia (KIR)',
      date: '03/25/2024'
    }
  ];
  public selectedDate: string | null = null;
  public isExpanded: boolean = false;
  public expandedIndexes: number[] = [0];

  dateOptions = [
    'Kaikki ajanjaksot',
    'Viimeiset 7 päivää',
    'Viimeiset 30 päivää',
    'Viimeiset 6 kuukautta',
    'Viime vuosi',
  ];

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.patientID = this.route.snapshot.paramMap.get('patientID');
  }

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    console.log('searchTerm updated:', value);
  }

  onSelectDateChange(value: any) {
    this.selectedDate = value;
    console.log('Date changed:', value);
  }

  onExpandToggle(state: boolean) {
    this.isExpanded = state;
    if (state) {
      // Expand all
      this.expandedIndexes = this.myTableData.map((_, i) => i);
    } else {
      // Collapse all
      this.expandedIndexes = [];
    }
  }

  onExpandedIndexesChange(indexes: number[]) {
    this.expandedIndexes = indexes;
    this.isExpanded = indexes.length === this.myTableData.length;
  }
} 