import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { environment } from '@web/environments/environment'; // Use relative path
import { ApiResponse } from '@shared/models/api-response.model';
import { Speciality } from '@shared/models/speciality.model';
import { PractitionerService, PractitionerDto } from '../practitioner/practitioner.service';
// Removed IEnumerable import

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl || '';
  private practitionerService = inject(PractitionerService);

  constructor() {
    if (!this.apiUrl) {
      console.error('API Base URL is not configured in environment files!');
    }
  }

  getWelcomeMessage(): Observable<ApiResponse<string>> {
    const url = `${this.apiUrl}/Home`; // Changed '/home' to '/Home'
    return this.http.get<ApiResponse<string>>(url);
  }

  getSpecialities(): Observable<ApiResponse<Speciality[]>> { // Use Speciality[] directly
    const url = `${this.apiUrl}/speciality`; // This endpoint path seems correct based on HomeController
    return this.http.get<ApiResponse<Speciality[]>>(url);
  }

  getCurrentUser(): Observable<{ userId: string, userName: string }> {
    return this.http.get<{ userId: string, userName: string }>(`${this.apiUrl}/UserNotes/current-user`);
  }

  getCurrentUserPractitioner(): Observable<PractitionerDto> {
    return this.getCurrentUser().pipe(
      switchMap(user => this.practitionerService.getPractitionerByUserId(user.userId))
    );
  }

}