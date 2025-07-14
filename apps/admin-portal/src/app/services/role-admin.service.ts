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
import { ChangePasswordRequest } from '@shared/models/admin/change-password.model';

@Injectable({
  providedIn: 'root' // Provide globally or in RoleManagementModule if preferred
})
export class RoleAdminService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/admin/roles`; // Base URL for role admin API
  private issururl = `${environment.auth.issuer}`; // URL for issururl
  private permissionsUrl = `${environment.apiBaseUrl}/admin/permissions`; // URL for all permissions
  roles: RoleDto[] = [];
  
  username: string ;
  role: string;
  
  //https://localhost:7071/api/admin/roles/user
  // GET: Get all roles
  //https://localhost:7071/api/admin/roles/userRoleChange
  changeUserRole(userId: string, roleId: string): Observable<void> {
    const payload = {
      userId: userId,
      roleId: roleId
    };
    return this.http.put<void>(`${this.apiUrl}/UserManagement/userRoleChange`, payload).pipe(
      catchError(this.handleError)
    );
    //
  }
  
  setSystemRoles(role: any){
   this.roles = role;
  }
  getSystemRoles(){
    return this.roles;
  }
  getUsername(){
    return this.username;
  }
  getUserRole(){

    return this.role;
  }

  setUsername(username: string){
    this.username = username;

  }
  setUserRole(role: string){
    this.role = role;
    
  }

//https://localhost:7071/account/register?Username=umunawar&Email=usamamunawar@gmail.com&Password=Admin@123&ConfirmPassword=Admin@123
// registerUser(user: any): Observable<void> {
  
//   const url = 'https://localhost:7088/register';
//   const payload = {
//     email: user.email,
//     password: user.password
//   };

//   return this.http.post<void>(url, payload).pipe(
//     catchError(this.handleError)
//   );
// }

registerUser(user: any): Observable<void> {
  
  const url = this.apiUrl+'/UserManagement/createUserWithRole';
  const payload = {
    
      "useriId": "",
      "email": user.email,
      "password": user.password,
      "roleId": "a5b5c5d5-e5f5-1111-2222-333333333333"
    
  };

  return this.http.post<void>(url, payload).pipe(
    catchError(this.handleError)
  );
}

  getUsers(): Observable<UserDto[]> {
  
    // Assuming the API returns RoleDto[] directly or wrapped in ApiResponse
    // Adjust mapping based on actual API response structure
    return this.http.get<ApiResponse<UserDto[]>>(this.apiUrl+'/UserManagement').pipe(
      // Provide default empty array if data is null/undefined
      map(response => response.data ?? []),
      catchError(this.handleError)
    );
    // If API returns RoleDto[] directly:
    // return this.http.get<RoleDto[]>(this.apiUrl).pipe(catchError(this.handleError));
  }
  getRoles(): Observable<RoleDto[]> {
  
    // Assuming the API returns RoleDto[] directly or wrapped in ApiResponse
    // Adjust mapping based on actual API response structure
    return this.http.get<ApiResponse<RoleDto[]>>(this.apiUrl).pipe(
      // Provide default empty array if data is null/undefined
      map(response => response.data ?? []),
      catchError(this.handleError)
    );
    // If API returns RoleDto[] directly:
    // return this.http.get<RoleDto[]>(this.apiUrl).pipe(catchError(this.handleError));
  }

  // GET: Get a single role by ID
  getRole(id: string): Observable<RoleDto> {
     // Adjust mapping based on actual API response structure
    return this.http.get<ApiResponse<RoleDto>>(`${this.apiUrl}/${id}`).pipe(
      // Handle potential null/undefined for single item - throw error? return default?
      // For now, let's assume API guarantees non-null on success or throws 404 handled by catchError
      map(response => {
        if (!response.data) {
          throw new Error(`Role data not found in response for ID: ${id}`);
        }
        return response.data;
      }),
      catchError(this.handleError)
    );
     // If API returns RoleDto directly:
    // return this.http.get<RoleDto>(`${this.apiUrl}/${id}`).pipe(catchError(this.handleError));
  }

  // POST: Create a new role
  createRole(roleData: RoleCreateDto): Observable<RoleDto> {
     // Adjust mapping based on actual API response structure (API returns created RoleDto)
    return this.http.post<ApiResponse<RoleDto>>(this.apiUrl, roleData).pipe(
       // Handle potential null/undefined for created item
       map(response => {
         if (!response.data) {
           throw new Error('Created role data not found in response.');
         }
         return response.data;
       }),
       catchError(this.handleError)
    );
     // If API returns RoleDto directly:
    // return this.http.post<RoleDto>(this.apiUrl, roleData).pipe(catchError(this.handleError));
  }

  // PUT: Update an existing role's details
  updateRole(id: string, roleData: RoleUpdateDto): Observable<void> {
    // PUT typically returns 204 No Content on success
    return this.http.put<void>(`${this.apiUrl}/${id}`, roleData).pipe(
      catchError(this.handleError)
    );
  }

  // DELETE: Delete a role
  deleteRole(id: string): Observable<void> {
    // DELETE typically returns 204 No Content on success
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  // --- Permissions ---

  // GET: Get all available permissions grouped by feature
  getAllPermissions(): Observable<PermissionGroupDto[]> {
     // Adjust mapping based on actual API response structure
    return this.http.get<ApiResponse<PermissionGroupDto[]>>(this.permissionsUrl).pipe(
      // Provide default empty array if data is null/undefined
      map(response => response.data ?? []),
      catchError(this.handleError)
    );
     // If API returns PermissionGroupDto[] directly:
    // return this.http.get<PermissionGroupDto[]>(this.permissionsUrl).pipe(catchError(this.handleError));
  }

  // GET: Get permission IDs assigned to a specific role
  getRolePermissions(roleId: string): Observable<number[]> {
     // Adjust mapping based on actual API response structure
    return this.http.get<ApiResponse<number[]>>(`${this.apiUrl}/${roleId}/permissions`).pipe(
      // Provide default empty array if data is null/undefined
      map(response => response.data ?? []),
      catchError(this.handleError)
    );
     // If API returns number[] directly:
    // return this.http.get<number[]>(`${this.apiUrl}/${roleId}/permissions`).pipe(catchError(this.handleError));
  }

  // PUT: Update permissions assigned to a role
  updateRolePermissions(roleId: string, permissionIds: number[]): Observable<void> {
    const payload: UpdateRolePermissionsDto = { permissionIds };
    // PUT typically returns 204 No Content on success
    return this.http.put<void>(`${this.apiUrl}/${roleId}/permissions`, payload).pipe(
      catchError(this.handleError)
    );
  }


  private handleError(error: HttpErrorResponse) {
    // Basic error handling - enhance as needed (e.g., logging, user notification)
    console.error('API Error:', error);
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      // Try to get specific error message from standard ApiErrorResponse structure
      const apiError = error.error as ApiErrorResponse;
      if (apiError && apiError.message) {
          errorMessage = `Error ${error.status}: ${apiError.message}`;
      } else {
          errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
      }
    }
    return throwError(() => new Error(errorMessage));
  }

  //https://localhost:7071/api/admin/roles/UserManagement/deleteUser/feb28ba2-b162-459c-b90f-c2f847383715
  deleteUser(userId: string): Observable<void> {
    const url = `${this.apiUrl}/UserManagement/deleteUser/${userId}`;
    return this.http.delete<void>(url).pipe(
      catchError(this.handleError)
    );
  }

  changePassword(request: ChangePasswordRequest): Observable<ApiResponse<string>> {
    return this.http.put<ApiResponse<string>>(`${this.apiUrl}/UserManagement/changePassword`, request).pipe(
      catchError(this.handleError)
    );
  }
//https://localhost:7088/api/logs?pageNumber=1&pageSize=10
   getLogs(pageNumber: number, pageSize: number): Observable<any> {
    const url = `${environment.auth.issuer}/api/logs?pageNumber=${pageNumber}&pageSize=${pageSize}`;
    return this.http.get<any>(url).pipe(
      map((response) => response), // Process the response if needed
      catchError(this.handleError) // Handle errors
    );
  }
}