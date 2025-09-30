import { Component, Inject, OnInit, OnDestroy, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '@shared/services/language.service';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';
import { SortButtonComponent } from './components/sort-button/sort-button.component';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { PatientService, Patient } from '../../services/patient/patient.service';
import { debounceTime, distinctUntilChanged, Subject, catchError, of, filter, Subscription } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-patient-overview',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    FormsModule,
    MatIconModule,
    MatProgressSpinnerModule,
    TopMenuComponent,
    SortButtonComponent,
    AppInputComponent
  ],
  templateUrl: './patient-overview.component.html',
  styleUrl: './patient-overview.component.css'
})
export class PatientOverviewComponent implements OnInit, OnDestroy {
  constructor(
    private languageService: LanguageService,
    private authService: AuthService,
    private titleService: Title,
    private router: Router,
    private route: ActivatedRoute,
    private patientService: PatientService
  ) { }

  @Inject(PLATFORM_ID) private platformId: Object

  public searchTerm: string = '';
  sortKey: string | null = null;
  sortDirection: 'asc' | 'desc' | null = null;
  selectedGender: string | null = null;
  patients: Patient[] = [];
  filteredPatients: Patient[] = [];
  isLoading: boolean = false;
  error: string | null = null;
  appointmentId: string | null = null;
  private searchSubject = new Subject<string>();
  private routerSubscription?: Subscription;

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('ApolloMed | Patient Overview');

    // Get appointment ID from route parameter
    this.appointmentId = this.route.snapshot.paramMap.get('appointmentId');
    
    if (this.appointmentId) {
      console.log('Appointment ID from URL:', this.appointmentId);
    }

    if (isPlatformBrowser(this.platformId)) {
      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }

    // Setup search debounce
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(() => {
      this.loadPatients();
    });

    // Subscribe to router events to refresh data when navigating to this page
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      filter((event: NavigationEnd) => event.url.includes('/patient-overview'))
    ).subscribe(() => {
      console.log('Patient Overview: Refreshing data after navigation');
      this.loadPatients();
    });

    // Initial load
    this.loadPatients();
  }

  ngOnDestroy(): void {
    // Clean up subscription
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  private loadPatients() {
    this.isLoading = true;
    this.error = null;
    
    this.patientService.getPatients(
      this.searchTerm || undefined,
      this.sortKey || undefined,
      this.sortDirection === 'desc'
    ).pipe(
      catchError(error => {
        console.error('Error loading patients:', error);
        this.error = 'Failed to load patients. Please try again later.';
        return of([]);
      })
    ).subscribe({
      next: (patients) => {
        this.patients = Array.isArray(patients) ? patients : [];
        this.applyGenderFilter();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading patients:', error);
        this.error = 'Failed to load patients. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  private applyGenderFilter() {
    if (this.selectedGender) {
      this.filteredPatients = this.patients.filter(p => p.gender === this.selectedGender);
    } else {
      this.filteredPatients = this.patients;
    }
  }

  onSortChange(event: { sortKey: string, direction: 'asc' | 'desc' | null }) {
    this.sortKey = event.direction ? event.sortKey : null;
    this.sortDirection = event.direction;
    this.loadPatients();
  }

  onVisitDateSort(direction: 'asc' | 'desc') {
    this.sortKey = 'visitDate';
    this.sortDirection = direction;
    
    // Start with the base patient list (respecting gender filter if applied)
    let patientsToSort = this.selectedGender 
      ? this.patients.filter(p => p.gender === this.selectedGender)
      : [...this.patients];

    // Sort by lastVisitDate
    this.filteredPatients = patientsToSort.sort((a, b) => {
      const dateA = a.lastVisitDate ? new Date(a.lastVisitDate).getTime() : 0;
      const dateB = b.lastVisitDate ? new Date(b.lastVisitDate).getTime() : 0;
      
      if (direction === 'desc') {
        // Newest first (most recent dates first)
        return dateB - dateA;
      } else {
        // Oldest first (oldest dates first)
        return dateA - dateB;
      }
    });
  }

  onAgeSort(direction: 'asc' | 'desc') {
    this.sortKey = 'age';
    this.sortDirection = direction;
    
    // Start with the base patient list (respecting gender filter if applied)
    let patientsToSort = this.selectedGender 
      ? this.patients.filter(p => p.gender === this.selectedGender)
      : this.patients;
    
    // Calculate age and sort locally
    const patientsWithAge = patientsToSort.map(p => ({
      ...p,
      calculatedAge: this.calculateAge(p.birthday)
    }));

    if (direction === 'asc') {
      // Youngest to oldest (ascending age: 0 -> 100)
      this.filteredPatients = patientsWithAge.sort((a, b) => a.calculatedAge - b.calculatedAge);
    } else {
      // Oldest to youngest (descending age: 100 -> 0)
      this.filteredPatients = patientsWithAge.sort((a, b) => b.calculatedAge - a.calculatedAge);
    }
  }

  private calculateAge(birthday: string): number {
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  }

  onGenderFilter(gender: string | null) {
    this.selectedGender = gender;
    this.applyGenderFilter();
  }

  onPatientIdSort(direction: 'asc' | 'desc') {
    this.sortKey = 'patientId';
    this.sortDirection = direction;
    this.loadPatients();
  }

  onSearchTermChange(value: string) {
    this.searchTerm = value;
    this.searchSubject.next(value);
  }

  viewPatient(patient: Patient) {
    this.router.navigate(['/patient-brief', patient.patientId]);
  }
} 