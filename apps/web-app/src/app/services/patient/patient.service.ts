import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Appointment } from '@shared/models/appointment.model';
import { CreateAppointmentDto } from '../appointment/appointment.service';

export interface Patient {
  id: number;
  patientId: string;
  fullName: string;
  gender: string;
  birthday: string;
  lastVisitDate: string;
}

export interface PatientVisit {
  visitId: number;
  visitDate: string;
  visitType: string;
  doctorName: string;
  notes: string;
}

export interface PatientDetails {
  patient: Patient;
  visits: PatientVisit[];
}

export interface PatientBrief {
  id: number;
  fullName: string;
  patientId: string;
  birthday: string;
  gender: string;
  phoneNumber: string;
  city: string;
  language: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  bloodGroup: string;
  diagnoses: string;
  hypersensitivity: string;
  treatmentLimitations: string;
  foreignObjects: string;
  risksOfInfection: string;
  height: number;
  weight: number;
  bmi: number;
  lastVisitDate: string;
}

export interface PatientDto {
  id: number;
  fullName: string;
  patientId: string;
  birthday: string;
  gender: string;
  phoneNumber: string;
  city: string;
  language: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  bloodGroup: string;
  diagnoses: string;
  hypersensitivity: string;
  treatmentLimitations: string;
  foreignObjects: string;
  risksOfInfection: string;
  height: number;
  weight: number;
  bmi: number;
}

export interface PatientAppointment {
  id: number;
  doctorName: string;
  doctorDepartment: string;
  eventType: string;
  visitReason: string;
  status: string;
  appointmentDateTime: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = `${environment.apiBaseUrl}/patient`;

  constructor(private http: HttpClient) {}

  getPatients(searchTerm?: string, sortBy?: string, desc?: boolean): Observable<Patient[]> {
    console.log('getPatients', searchTerm, sortBy, desc);
    let params = new HttpParams();
    
    if (searchTerm) {
      params = params.set('searchTerm', searchTerm);
    }
    
    if (sortBy) {
      params = params.set('sortBy', sortBy);
      if (desc) {
        params = params.set('desc', 'true');
      }
    }

    return this.http.get<ApiResponse<Patient[]>>(`${this.apiUrl}/list-with-visits`, { params }).pipe(
      map(response => response.data || [])
    );
  }

  getPatientDetails(patientId: string): Observable<PatientDetails> {
    return this.http.get<PatientDetails>(`${this.apiUrl}/by-patient-id/${patientId}`);
  }

  getPatientBrief(patientId: string): Observable<PatientBrief> {
    return this.http.get<ApiResponse<PatientBrief>>(`${this.apiUrl}/by-patient-id/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientReview(patientId: string): Observable<PatientDto> {
    return this.http.get<ApiResponse<PatientDto>>(`${this.apiUrl}/by-patient-id/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientAppointments(patientId: string): Observable<PatientAppointment[]> {
    return this.http.get<ApiResponse<Patient>>(`${this.apiUrl}/by-patient-id/${patientId}`).pipe(
      switchMap(response => {
        if (!response.data) {
          throw new Error('Patient not found');
        }
        return this.http.get<ApiResponse<PatientAppointment[]>>(`${environment.apiBaseUrl}/appointment/patient/${response.data.id}`);
      }),
      map(response => response.data)
    );
  }

   submitVisitEvent(event: CreateAppointmentDto): Observable<ApiResponse<any>> {
      const url = `${this.apiUrl}/visit-event`;
      return this.http.post<ApiResponse<any>>(url, event);
    }
    // createAppointment(appointment: CreateAppointmentDto): Observable<ApiResponse<any>> {
    //     return this.http.post<ApiResponse<any>>(this.apiUrl, appointment);
    //   }
} 