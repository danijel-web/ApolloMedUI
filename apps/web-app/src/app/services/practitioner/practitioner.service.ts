import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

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
} 