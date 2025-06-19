import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

// Import TS Interfaces mirroring backend DTOs
import { RoleDto, RoleCreateDto, RoleUpdateDto, UserDto } from '@shared/models/admin/roles/role.dto'; // Use alias and new file
import { PermissionGroupDto, PermissionDto, UpdateRolePermissionsDto } from '@shared/models/admin/roles/permission.dto'; // Use alias and new file
import { ApiResponse } from '@shared/models/api-response.model';
import { ApiErrorResponse } from '@shared/models/api-error-response.model';

@Injectable({
  providedIn: 'root' // Provide globally or in RoleManagementModule if preferred
})
export class logService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/admin/roles`; // Base URL for role admin API
  private issururl = `${environment.auth.issuer}`; // URL for issururl
  private permissionsUrl = `${environment.apiBaseUrl}/admin/permissions`; // URL for all permissions
 //https://localhost:7088/api/logs
  getLogs(pageNumber: number, pageSize: number): Observable<any> {
    const url = `${environment.auth.issuer}/api/logs?pageNumber=${pageNumber}&pageSize=${pageSize}`;
    return this.http.get<any>(url).pipe(
      map((response) => response), // Process the response if needed
      catchError(this.handleError) // Handle errors
    );
  }
  
  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('An error occurred:', error.message);
    return throwError(() => new Error('Something went wrong. Please try again later.'));
  }
 
}