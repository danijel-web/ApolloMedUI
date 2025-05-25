import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DoctorDto {
  id: number;
  name: string;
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
  private apiUrl = `${environment.apiBaseUrl}/client/doctors`;

  constructor(private http: HttpClient) {}

  getDoctorById(id: number): Observable<DoctorDto> {
    return this.http.get<ApiResponse<DoctorDto>>(`${this.apiUrl}/${id}`).pipe(
      map(response => response.data)
    );
  }
} 