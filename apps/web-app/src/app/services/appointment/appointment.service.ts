import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface CreateAppointmentDto {
  patientId: number;
  doctorId: string;
  eventType: string;
  visitReason: string;
  doctorName: string;
  doctorDepartment: string;
  status: number;
  appointmentDateTime: string;
  note: string;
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
} 