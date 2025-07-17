import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DUMMY_DOCTORS } from './dummy';

export interface DoctorDto {
  id: number;
  fullName: string;
  birthday: string;
  gender: string;
  level: string;
  department: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private apiUrl = `${environment.apiBaseUrl}/doctor`;

  constructor(private http: HttpClient) {}

  getDoctorById(id: string): Observable<DoctorDto> {
    const doctor = DUMMY_DOCTORS.find(doc => doc.id.toString() === id);
    return of(doctor as DoctorDto);
  }

  // getDoctorById(id: string): Observable<DoctorDto> {
  //   return this.http.get<ApiResponse<DoctorDto>>(`${this.apiUrl}/${id}`).pipe(
  //     map(response => response.data)
  //   );
  // }
} 