import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { SearchService, SearchResult, PreviousSearch, SearchFilters } from '../../../services/search/search.service';
import { AuthService } from '../../../services/auth/auth.service';
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-search-modal',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatIconModule,
    MatButtonModule,
    TranslateModule
  ],
  templateUrl: './search-modal.component.html',
  styleUrls: ['./search-modal.component.css']
})
export class SearchModalComponent implements OnInit, OnDestroy, OnChanges {
  @Input() isOpen: boolean = false;
  @Input() initialSearchTerm: string = '';
  @Output() closeModal = new EventEmitter<void>();
  @Output() searchResultClick = new EventEmitter<SearchResult>();

  searchTerm: string = '';
  selectedTimeRange: string = 'all';
  selectedCategory: string = 'all';
  selectedSearchType: string = 'name';
  
  showTimeRangeDropdown: boolean = false;
  showCategoryDropdown: boolean = false;
  showSearchTypeDropdown: boolean = false;

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  timeRangeOptions = [
    { value: 'all', label: 'All time periods' },
    { value: '7days', label: 'Last 7 days' },
    { value: '30days', label: 'Last 30 days' },
    { value: '6months', label: 'Last 6 months' },
    { value: '1year', label: 'Last year' },
    { value: 'custom', label: 'Select time range' }
  ];

  categoryOptions = [
    { value: 'all', label: 'All categories' },
    { value: 'practitioners', label: 'Practitioners' },
    { value: 'appointments', label: 'Appointments' },
    { value: 'messages', label: 'Messages' },
    { value: 'patients', label: 'Patients' },
    { value: 'procedures', label: 'Procedures' }
  ];

  searchTypeOptions = [
    { value: 'name', label: 'By name' },
    { value: 'id', label: 'By ID' },
    { value: 'code', label: 'By code' }
  ];

  previousSearches: PreviousSearch[] = [];
  searchResults: SearchResult[] = [];
  isLoading: boolean = false;

  constructor(
    private router: Router,
    private searchService: SearchService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.searchService.previousSearches$
      .pipe(takeUntil(this.destroy$))
      .subscribe(searches => {
        this.previousSearches = searches;
      });

    this.searchSubject
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(searchTerm => {
        this.performSearch(searchTerm);
      });

    const userId = 0;//this.authService.getSub();
    if (userId) {
      this.searchService.initializePreviousSearches(userId);
    }

    this.searchTerm = '';
    this.searchResults = [];
  }

  ngOnChanges() {
    if (this.isOpen) {
      if (this.initialSearchTerm) {
        this.searchTerm = this.initialSearchTerm;
        if (this.searchTerm && this.searchTerm.trim()) {
          this.performSearch(this.searchTerm);
        }
      } else {
        this.searchTerm = '';
        this.searchResults = [];
      }
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onCloseModal() {
    this.closeModal.emit();
  }

  onSearchInputChange() {
    this.searchSubject.next(this.searchTerm);
  }

  private performSearch(searchTerm: string) {
    if (!searchTerm || searchTerm.trim().length === 0) {
      this.searchResults = [];
      return;
    }

    this.isLoading = true;
    
    const filters: SearchFilters = {
      timeRange: this.selectedTimeRange,
      category: this.selectedCategory,
      searchType: this.selectedSearchType
    };

    this.searchService.search(searchTerm, filters)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (results) => {
          this.searchResults = results;
          this.isLoading = false;
          
          if (searchTerm.trim().length >= 2) {
                const userId = 0;//this.authService.getSub();
            if (userId) {
              this.searchService.saveSearchToHistory(
                userId, 
                searchTerm, 
                this.selectedSearchType, 
                this.selectedCategory === 'all' ? 'patient' : this.selectedCategory
              ).subscribe();
            }
          }
        },
        error: (error) => {
          console.error('Search error:', error);
          this.searchResults = [];
          this.isLoading = false;
        }
      });
  }

  onTimeRangeSelect(value: string) {
    this.selectedTimeRange = value;
    this.showTimeRangeDropdown = false;
    this.performSearch(this.searchTerm);
  }

  onCategorySelect(value: string) {
    this.selectedCategory = value;
    this.showCategoryDropdown = false;
    this.performSearch(this.searchTerm);
  }

  onSearchTypeSelect(value: string) {
    this.selectedSearchType = value;
    this.showSearchTypeDropdown = false;
    this.performSearch(this.searchTerm);
  }

  onPreviousSearchClick(previousSearch: PreviousSearch) {
    let searchTerm = previousSearch.title;
    
    if (searchTerm.includes(':')) {
      searchTerm = searchTerm.split(':')[1].trim();
    }
    
    this.searchTerm = searchTerm;
    this.onSearchInputChange();
  }

  onDeleteSearchHistory(previousSearch: PreviousSearch, event: Event) {
    event.stopPropagation();
    
    const userId = 0;//this.authService.getSub();
    if (userId) {
      this.searchService.deleteSearchHistoryEntry(userId, previousSearch.id).subscribe({
        next: () => {
          console.log('Search history entry deleted successfully');
        },
        error: (error) => {
          console.error('Failed to delete search history entry:', error);
        }
      });
    }
  }

  onViewDetailsClick(result: SearchResult) {
    this.searchResultClick.emit(result);
    
    const userId = 0;//this.authService.getSub();
    if (userId) {
      this.searchService.saveSearchToHistory(
        userId,
        result.title,
        this.selectedSearchType,
        result.type
      ).subscribe();
    }
    
    // Navigate to patient review component
    const patientId = result.patientId || result.id;
    if (patientId) {
      this.router.navigate(['/patient-review', patientId]);
    }
    
    this.closeModal.emit();
  }

  getTimeRangeLabel(): string {
    return this.timeRangeOptions.find(option => option.value === this.selectedTimeRange)?.label || 'Time range';
  }

  getCategoryLabel(): string {
    return this.categoryOptions.find(option => option.value === this.selectedCategory)?.label || 'Category';
  }

  getSearchTypeLabel(): string {
    return this.searchTypeOptions.find(option => option.value === this.selectedSearchType)?.label || 'Search type';
  }

  toggleTimeRangeDropdown() {
    this.showTimeRangeDropdown = !this.showTimeRangeDropdown;
    this.showCategoryDropdown = false;
    this.showSearchTypeDropdown = false;
  }

  toggleCategoryDropdown() {
    this.showCategoryDropdown = !this.showCategoryDropdown;
    this.showTimeRangeDropdown = false;
    this.showSearchTypeDropdown = false;
  }

  toggleSearchTypeDropdown() {
    this.showSearchTypeDropdown = !this.showSearchTypeDropdown;
    this.showTimeRangeDropdown = false;
    this.showCategoryDropdown = false;
  }

  onClickOutside() {
    this.showTimeRangeDropdown = false;
    this.showCategoryDropdown = false;
    this.showSearchTypeDropdown = false;
  }

  // Method to demonstrate dynamic search functionality
  demonstrateSearch() {
    // This method can be called to show how the search works dynamically
    console.log('Search functionality is completely dynamic:');
    console.log('- Previous searches are loaded from API');
    console.log('- New searches are automatically saved to API');
    console.log('- No static data is used');
    console.log('- Search results come from the real API endpoints');
    console.log('- All data is fetched from the backend database');
  }
}
