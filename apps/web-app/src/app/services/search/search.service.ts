import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface SearchResult {
  id: string;
  type: 'patient' | 'diagnosis' | 'appointment' | 'practitioner';
  title: string;
  description: string;
  patientId?: string;
  patientName?: string;
  patientAge?: number;
  patientGender?: string;
  lastViewed?: string;
  date?: string;
}

export interface PreviousSearch {
  id: string;
  type: 'patient' | 'diagnosis' | 'appointment' | 'practitioner';
  title: string;
  lastViewed: string;
  patientId?: string;
}

export interface SearchFilters {
  timeRange: string;
  category: string;
  searchType: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface GlobalSearchRequest {
  searchTerm: string;
  timeRange?: string;
  category?: string;
  searchType?: string;
  entityTypes?: string[];
  page?: number;
  pageSize?: number;
}

export interface PatientSearchRequest {
  searchTerm: string;
  searchType?: string;
  timeRange?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}

export interface DoctorSearchRequest {
  searchTerm: string;
  searchType?: string;
  timeRange?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}

export interface SearchResultResponse {
  items: SearchResult[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasMore: boolean;
  entityTypeCounts?: { [key: string]: number };
}

export interface PreviousSearchResponse {
  id: string;
  userId: string;
  searchTerm: string;
  searchType: string;
  entityType: string;
  lastSearched: string;
  searchCount: number;
}

export interface SaveSearchRequest {
  userId: string;
  searchTerm: string;
  searchType: string;
  entityType: string;
}

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  
  private previousSearchesSubject = new BehaviorSubject<PreviousSearch[]>([]);
  public previousSearches$ = this.previousSearchesSubject.asObservable();

  private readonly apiUrl = environment.apiBaseUrl + '/search';

  constructor(private http: HttpClient) {
    this.previousSearchesSubject.next([]);
  }

  /**
   * Initialize previous searches from API
   */
  initializePreviousSearches(userId: string): void {
    this.getSearchHistory(userId).subscribe({
      next: (searches) => {
        const formattedSearches: PreviousSearch[] = searches.map(search => ({
          id: search.id,
          type: search.entityType as any,
          title: this.formatSearchTitle(search.searchTerm, search.searchType),
          lastViewed: this.formatLastViewed(search.lastSearched),
              patientId: undefined
        }));
        this.previousSearchesSubject.next(formattedSearches);
      },
      error: (error) => {
        console.error('Error loading previous searches:', error);
        this.previousSearchesSubject.next([]);
      }
    });
  }

  /**
   * Perform global search across all entities
   */
  search(searchTerm: string, filters: SearchFilters): Observable<SearchResult[]> {
    const searchRequest: GlobalSearchRequest = {
      searchTerm: searchTerm,
      timeRange: filters.timeRange,
      category: filters.category,
      searchType: filters.searchType,
      entityTypes: this.getEntityTypesFromCategory(filters.category),
      page: 1,
      pageSize: 50
    };

    return this.http.post<ApiResponse<SearchResultResponse>>(`${this.apiUrl}/global`, searchRequest)
      .pipe(
        map(response => response.data.items),
        catchError(error => {
          console.error('Search error:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Search patients specifically
   */
  searchPatients(searchTerm: string, filters: SearchFilters): Observable<SearchResult[]> {
    const searchRequest: PatientSearchRequest = {
      searchTerm: searchTerm,
      searchType: filters.searchType,
      timeRange: filters.timeRange,
      category: filters.category,
      page: 1,
      pageSize: 50
    };

    return this.http.post<ApiResponse<SearchResultResponse>>(`${this.apiUrl}/patients`, searchRequest)
      .pipe(
        map(response => response.data.items),
        catchError(error => {
          console.error('Patient search error:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Search practitioners specifically
   */
  searchPractitioners(searchTerm: string, filters: SearchFilters): Observable<SearchResult[]> {
    const searchRequest: DoctorSearchRequest = {
      searchTerm: searchTerm,
      searchType: filters.searchType,
      timeRange: filters.timeRange,
      category: filters.category,
      page: 1,
      pageSize: 50
    };

    return this.http.post<ApiResponse<SearchResultResponse>>(`${this.apiUrl}/practitioners`, searchRequest)
      .pipe(
        map(response => response.data.items),
        catchError(error => {
          console.error('Practitioner search error:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Get search history from API
   */
  getSearchHistory(userId: string): Observable<PreviousSearchResponse[]> {
    return this.http.get<ApiResponse<PreviousSearchResponse[]>>(`${this.apiUrl}/history/${userId}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error getting search history:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Save search to history via API
   */
  saveSearchToHistory(userId: string, searchTerm: string, searchType: string, entityType: string): Observable<any> {
    const saveRequest: SaveSearchRequest = {
      userId: userId,
      searchTerm: searchTerm,
      searchType: searchType,
      entityType: entityType
    };

    return this.http.post<ApiResponse<string>>(`${this.apiUrl}/history`, saveRequest)
      .pipe(
        tap(() => {
          this.initializePreviousSearches(userId);
        }),
        catchError(error => {
          console.error('Error saving search history:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Clear search history via API
   */
  clearSearchHistory(userId: string): Observable<any> {
    return this.http.delete<ApiResponse<string>>(`${this.apiUrl}/history/${userId}`)
      .pipe(
        tap(() => {
          this.previousSearchesSubject.next([]);
        }),
        catchError(error => {
          console.error('Error clearing search history:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Delete a specific search history entry via API
   */
  deleteSearchHistoryEntry(userId: string, searchHistoryId: string): Observable<any> {
    return this.http.delete<ApiResponse<string>>(`${this.apiUrl}/history/${userId}/${searchHistoryId}`)
      .pipe(
        tap(() => {
          const currentSearches = this.previousSearchesSubject.value;
          const updatedSearches = currentSearches.filter(search => search.id !== searchHistoryId);
          this.previousSearchesSubject.next(updatedSearches);
        }),
        catchError(error => {
          console.error('Error deleting search history entry:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Get search suggestions from API
   */
  getSearchSuggestions(query: string, limit: number = 10): Observable<any[]> {
    const params = new HttpParams()
      .set('query', query)
      .set('limit', limit.toString());

    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/suggestions`, { params })
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error getting search suggestions:', error);
          return throwError(() => error);
        })
      );
  }

  /**
   * Get patient by ID from API
   */
  getPatientById(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${environment.apiBaseUrl}/patient/by-patient-id/${patientId}`)
      .pipe(
        map(response => response.data),
        catchError(error => {
          console.error('Error getting patient by ID:', error);
          return throwError(() => error);
        })
      );
  }

  // Helper methods
  private getEntityTypesFromCategory(category: string): string[] {
    switch (category) {
      case 'patients':
        return ['patient'];
      case 'practitioners':
        return ['practitioner'];
      case 'appointments':
        return ['appointment'];
      case 'procedures':
        return ['diagnosis'];
      default:
        return ['patient', 'practitioner', 'appointment', 'diagnosis'];
    }
  }

  private formatSearchTitle(searchTerm: string, searchType: string): string {
    const term = searchTerm.trim();
    
    switch (searchType) {
      case 'name':
        return `Patient: ${term}`;
      case 'id':
        return `ID: ${term}`;
      case 'code':
        return `Code: ${term}`;
      default:
        return term;
    }
  }

  private formatLastViewed(lastSearched: string): string {
    const date = new Date(lastSearched);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInDays === 0) {
      return 'Just now';
    } else if (diffInDays === 1) {
      return '1 day ago';
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
      const months = Math.floor(diffInDays / 30);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    }
  }
}
