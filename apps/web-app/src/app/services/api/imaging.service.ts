import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { 
  ImagingViewModel,
  CreateImagingRequest,
  ImagingResponse
} from '@shared/models/imaging.model';
import { ApiResponse } from '@shared/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class ImagingService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/PatientEventVisit`;

  /**
   * Create a new imaging referral
   */
  createImaging(imaging: CreateImagingRequest): Observable<ImagingResponse> {
    // Convert the request to match backend expectations
    const backendRequest = {
      patientId: imaging.patientId,
      appointmentId: imaging.appointmentId || null,
      unit: imaging.unit || null,
      urgency: imaging.urgency,
      examination: imaging.examination,
      isPregnant: imaging.isPregnant || null,
      notes: imaging.notes || null
    };
    
    console.log('Sending imaging request to backend:', backendRequest);
    return this.http.post<ImagingResponse>(`${this.apiUrl}/imaging`, backendRequest);
  }

  /**
   * Get imaging referrals by appointment ID
   */
  getImagingByAppointment(appointmentId: string): Observable<ImagingViewModel[]> {
    return this.http.get<ImagingViewModel[]>(`${this.apiUrl}/imaging/appointment/${appointmentId}`);
  }

  /**
   * Get imaging referral by ID
   */
  getImagingById(id: string): Observable<ImagingViewModel> {
    return this.http.get<ImagingViewModel>(`${this.apiUrl}/imaging/${id}`);
  }

  /**
   * Update an existing imaging referral
   */
  updateImaging(id: string, imaging: ImagingViewModel): Observable<ImagingResponse> {
    return this.http.put<ImagingResponse>(`${this.apiUrl}/imaging/${id}`, imaging);
  }

  /**
   * Delete an imaging referral
   */
  deleteImaging(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/imaging/${id}`);
  }
}
