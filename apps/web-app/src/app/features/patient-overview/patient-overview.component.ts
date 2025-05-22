import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SharedUiModule } from '../../core/shared-ui/shared-ui/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '@shared/services/language.service';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';
import { SortButtonComponent } from './components/sort-button/sort-button.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-patient-overview',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    FormsModule,
    TopMenuComponent,
    SortButtonComponent
  ],
  templateUrl: './patient-overview.component.html',
  styleUrl: './patient-overview.component.css'
})
export class PatientOverviewComponent implements OnInit {

  constructor(
    private languageService: LanguageService,
    private authService: AuthService,
    private titleService: Title,
    private router: Router
  ) { }

  @Inject(PLATFORM_ID) private platformId: Object

  public searchTerm: string = '';
  sortKey: string | null = null;
  sortDirection: 'asc' | 'desc' | null = null;

    patients = [
    {
      name: 'Olavi Virtanen',
      id: '240545-123Y',
      lastVisit: '15.9.2024'
    },
    {
      name: 'Eeva Korhonen',
      id: '150238-456K',
      lastVisit: '11.8.2024'
    },
    {
      name: 'Matti Nieminen',
      id: '300640-789P',
      lastVisit: '7.7.2024'
    },
    {
      name: 'Aino Mäkinen',
      id: '010230-321N',
      lastVisit: '2.5.2024'
    },
    {
      name: 'Pertti Laaksonen',
      id: '121134-654M',
      lastVisit: '20.4.2024'
    },
    {
      name: 'Liisa Saarinen',
      id: '180544-987T',
      lastVisit: '18.3.2024'
    },
    {
      name: 'Kalevi Koskinen',
      id: '250231-159A',
      lastVisit: '15.2.2024'
    },
    {
      name: 'Olavi Virtanen',
      id: '240545-123Y',
      lastVisit: '15.9.2024'
    },
    {
      name: 'Eeva Korhonen',
      id: '150238-456K',
      lastVisit: '11.8.2024'
    },
    {
      name: 'Matti Nieminen',
      id: '300640-789P',
      lastVisit: '7.7.2024'
    },
    {
      name: 'Aino Mäkinen',
      id: '010230-321N',
      lastVisit: '2.5.2024'
    },
    {
      name: 'Pertti Laaksonen',
      id: '121134-654M',
      lastVisit: '20.4.2024'
    },
  ];

  get filteredPatients() {
    if (!this.searchTerm) {
      return this.patients;
    }
    const term = this.searchTerm.toLowerCase();
    return this.patients.filter(patient =>
      patient.name.toLowerCase().includes(term) ||
      patient.id.toLowerCase().includes(term) ||
      (patient.lastVisit && patient.lastVisit.toLowerCase().includes(term))
    );
  }

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('Apollo Med | Patient Overview');

    if (isPlatformBrowser(this.platformId)) {
      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }
  }

  onSortChange(event: { sortKey: string, direction: 'asc' | 'desc' | null }) {
    this.sortKey = event.direction ? event.sortKey : null;
    this.sortDirection = event.direction;

    console.log('Sorting by', this.sortKey, 'direction', this.sortDirection);
    // Optional: perform the actual sorting of patients here
  }

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    console.log('searchTerm updated:', value);
  }

  viewPatient(patient: any) {
    console.log('Viewing patient with ID:', patient.id);
    // this.router.navigate(['/patient-review', patient.id]);
  }
} 