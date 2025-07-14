import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

// Import TypeScript interfaces mirroring backend DTOs
import { 
  TenantListDto, 
  TenantDto, 
  CreateTenantDto, 
  UpdateTenantDto, 
  TenantStatisticsDto 
} from '@shared/models/tenant-management/tenant.dto';
import { ApiResponse } from '@shared/models/api-response.model';
import { ApiErrorResponse } from '@shared/models/api-error-response.model';

@Injectable({
  providedIn: 'root'
})
export class TenantApiService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/admin/tenants`;

  /**
   * Get all tenants with optional pagination and search
   */
  getTenants(pageNumber: number = 1, pageSize: number = 10, searchTerm?: string): Observable<TenantListDto[]> {
    let params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    if (searchTerm && searchTerm.trim()) {
      params = params.set('searchTerm', searchTerm.trim());
    }

    return this.http.get<ApiResponse<TenantListDto[]>>(this.apiUrl, { params }).pipe(
      map(response => response.data ?? []),
      catchError(this.handleError)
    );
  }

  /**
   * Get tenant by ID
   */
  getTenant(id: number): Observable<TenantDto> {
    return this.http.get<ApiResponse<TenantDto>>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        if (!response.data) {
          throw new Error(`Tenant data not found in response for ID: ${id}`);
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get tenant by subdomain
   */
  getTenantBySubdomain(subdomain: string): Observable<TenantDto> {
    return this.http.get<ApiResponse<TenantDto>>(`${this.apiUrl}/by-subdomain/${subdomain}`).pipe(
      map(response => {
        if (!response.data) {
          throw new Error(`Tenant data not found in response for subdomain: ${subdomain}`);
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Create a new tenant
   */
  createTenant(tenantData: CreateTenantDto): Observable<TenantDto> {
    return this.http.post<ApiResponse<TenantDto>>(this.apiUrl, tenantData).pipe(
      map(response => {
        if (!response.data) {
          throw new Error('Created tenant data not found in response.');
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Update an existing tenant
   */
  updateTenant(id: number, tenantData: UpdateTenantDto): Observable<TenantDto> {
    return this.http.put<ApiResponse<TenantDto>>(`${this.apiUrl}/${id}`, tenantData).pipe(
      map(response => {
        if (!response.data) {
          throw new Error('Updated tenant data not found in response.');
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Delete a tenant
   */
  deleteTenant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Set tenant active status (activate/deactivate)
   */
  setTenantActiveStatus(id: number, isActive: boolean): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/status`, isActive).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Check if subdomain is available
   */
  checkSubdomainAvailability(subdomain: string, excludeTenantId?: number): Observable<boolean> {
    let params = new HttpParams();
    if (excludeTenantId) {
      params = params.set('excludeTenantId', excludeTenantId.toString());
    }

    return this.http.get<ApiResponse<boolean>>(`${this.apiUrl}/subdomain-availability/${subdomain}`, { params }).pipe(
      map(response => response.data ?? false),
      catchError(this.handleError)
    );
  }

  /**
   * Get tenant statistics
   */
  getTenantStatistics(id: number): Observable<TenantStatisticsDto> {
    return this.http.get<ApiResponse<TenantStatisticsDto>>(`${this.apiUrl}/${id}/statistics`).pipe(
      map(response => {
        if (!response.data) {
          throw new Error(`Tenant statistics not found in response for ID: ${id}`);
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Tenant API Error:', error);
    
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      const apiError = error.error as ApiErrorResponse;
      if (apiError && apiError.message) {
        errorMessage = apiError.message;
      } else if (error.status === 404) {
        errorMessage = 'Tenant not found';
      } else if (error.status === 403) {
        errorMessage = 'You do not have permission to perform this action';
      } else if (error.status === 401) {
        errorMessage = 'You are not authorized to access this resource';
      } else if (error.status === 400) {
        errorMessage = 'Invalid request data';
      } else if (error.status >= 500) {
        errorMessage = 'Server error occurred. Please try again later.';
      } else {
        errorMessage = `Error ${error.status}: ${error.message}`;
      }
    }
    
    return throwError(() => new Error(errorMessage));
  }
}