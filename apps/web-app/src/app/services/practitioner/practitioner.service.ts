import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
// import { DUMMY_DOCTORS } from './dummy';

export interface PractitionerDto {
  id: string;
  fullName: string;
  clinicId: number;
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

  // getDoctorById(id: string): Observable<DoctorDto> {
  //   return this.http.get<ApiResponse<DoctorDto>>(`${this.apiUrl}/${id}`).pipe(
  //     map(response => response.data)
  //   );
  // }
} 