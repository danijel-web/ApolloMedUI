import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CreateAppointmentDto {
  fullName: string;
  birthDate: string;
  patientId: string;
  eventType: string;
  visitReason: string;
  clinicId: number;
  status: 'Draft' | 'Completed' | 'Approved';
  practitionerId: string;
  visitDate: string;
  notes: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private apiUrl = `${environment.apiBaseUrl}/appointment`;

  constructor(private http: HttpClient) {}

  createAppointment(appointment: CreateAppointmentDto): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(this.apiUrl, appointment);
  }

  getAppointmentById(appointmentId: string): Observable<ApiResponse<any>> {
    const url = `${this.apiUrl}/${appointmentId}`;
    return this.http.get<ApiResponse<any>>(url);
  }

  checkAppointmentConflict(practitionerId: string, appointmentDateTime: string): Observable<{success: boolean, data: boolean, message: string}> {
    const url = `${this.apiUrl}/check-conflict`;
    const params = {
      practitionerId: practitionerId,
      appointmentDateTime: appointmentDateTime
    };
    return this.http.get<{success: boolean, data: boolean, message: string}>(url, { params });
  }
} 