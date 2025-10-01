import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface PractitionerDto {
  practitionerId: string;
  id: string;
  fullName: string;
  clinicId: number;
  specialization: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class PractitionerService {
  private apiUrl = `${environment.apiBaseUrl}/practitioner`;

  constructor(private http: HttpClient) {}

  getPractitionerById(id: string): Observable<PractitionerDto> {
    return this.http.get<ApiResponse<PractitionerDto>>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }

  getPractitionerByUserId(userId: string): Observable<PractitionerDto> {
    return this.http.get<ApiResponse<PractitionerDto>>(`${this.apiUrl}/by-user/${userId}`).pipe(
      map(response => response.data)
    );
  }
} 