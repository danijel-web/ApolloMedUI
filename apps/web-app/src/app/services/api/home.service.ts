import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@web/environments/environment'; // Use relative path
import { ApiResponse } from '@shared/models/api-response.model';
import { Speciality } from '@shared/models/speciality.model';
import { PatientVisit } from '@shared/models/PatientVisit.model';
// Removed IEnumerable import

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private http = inject(HttpClient); 
  private apiUrl = environment.apiBaseUrl || '';

  constructor() {
    if (!this.apiUrl) {
      console.error('API Base URL is not configured in environment files!');
    }
  }

  /**
   * Gets the welcome message from the /Home endpoint.
   */
  getWelcomeMessage(): Observable<ApiResponse<string>> {
    const url = `${this.apiUrl}/Home`; // Changed '/home' to '/Home'
    return this.http.get<ApiResponse<string>>(url);
  }

  /**
   * Gets the list of specialities from the /speciality endpoint.
   * Assumes the backend returns an array or collection within ApiResponse.data.
   */
  getSpecialities(): Observable<ApiResponse<Speciality[]>> { // Use Speciality[] directly
    const url = `${this.apiUrl}/speciality`; // This endpoint path seems correct based on HomeController
    return this.http.get<ApiResponse<Speciality[]>>(url);
  }

  submitVisitEvent(event: PatientVisit): Observable<ApiResponse<any>> {
  const url = `${this.apiUrl}/Home/visit-event`;
  return this.http.post<ApiResponse<any>>(url, event);
}
}