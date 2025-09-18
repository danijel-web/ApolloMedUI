import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { 
  LaboratoryReferralViewModel,
  CreateLaboratoryReferralRequest,
  LaboratoryReferralResponse
} from '@shared/models/laboratory-referral.model';
import { ApiResponse } from '@shared/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class LaboratoryReferralService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/PatientEventVisit`;

  /**
   * Create a new laboratory referral
   */
  createLaboratoryReferral(referral: CreateLaboratoryReferralRequest): Observable<LaboratoryReferralResponse> {
    // Convert the request to match backend expectations
    const backendRequest = {
      patientId: referral.patientId,
      appointmentId: referral.appointmentId || null,
      orderedTests: referral.orderedTests,
      sampleCollectionTime: referral.sampleCollectionTime,
      sampleCollectionSite: referral.sampleCollectionSite || null,
      referralType: referral.referralType,
      unit: referral.unit || null,
      priority: referral.priority || null,
      instructions: referral.instructions || null,
      additionalInformation: referral.additionalInformation
    };
    
    console.log('Sending request to backend:', backendRequest);
    return this.http.post<LaboratoryReferralResponse>(`${this.apiUrl}/lab`, backendRequest);
  }

  /**
   * Get laboratory referrals by appointment ID
   */
  getLaboratoryReferralsByAppointment(appointmentId: string): Observable<LaboratoryReferralViewModel[]> {
    return this.http.get<LaboratoryReferralViewModel[]>(`${this.apiUrl}/lab/appointment/${appointmentId}`);
  }

  /**
   * Get laboratory referral by ID
   */
  getLaboratoryReferralById(id: string): Observable<LaboratoryReferralViewModel> {
    return this.http.get<LaboratoryReferralViewModel>(`${this.apiUrl}/lab/${id}`);
  }

  /**
   * Update an existing laboratory referral
   */
  updateLaboratoryReferral(id: string, referral: LaboratoryReferralViewModel): Observable<LaboratoryReferralResponse> {
    return this.http.put<LaboratoryReferralResponse>(`${this.apiUrl}/lab/${id}`, referral);
  }

  /**
   * Delete a laboratory referral
   */
  deleteLaboratoryReferral(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/lab/${id}`);
  }
}
