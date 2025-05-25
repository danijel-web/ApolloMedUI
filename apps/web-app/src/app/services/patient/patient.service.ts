import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';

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
  department: string;
  type: string;
  date: string;
  additionalNote: string;
  status: string;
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
  private apiUrl = `${environment.apiBaseUrl}/client/patients`;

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

    return this.http.get<ApiResponse<Patient[]>>(`${this.apiUrl}/list`, { params }).pipe(
      map(response => response.data || [])
    );
  }

  getPatientDetails(patientId: string): Observable<PatientDetails> {
    return this.http.get<PatientDetails>(`${this.apiUrl}/brief/${patientId}`);
  }

  getPatientBrief(patientId: string): Observable<PatientBrief> {
    return this.http.get<ApiResponse<PatientBrief>>(`${this.apiUrl}/brief/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientReview(patientId: string): Observable<PatientDto> {
    return this.http.get<ApiResponse<PatientDto>>(`${this.apiUrl}/review/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientAppointments(patientId: string): Observable<PatientAppointment[]> {
    return this.http.get<ApiResponse<PatientAppointment[]>>(`${this.apiUrl}/review/${patientId}/appointments`).pipe(
      map(response => response.data)
    );
  }
} 