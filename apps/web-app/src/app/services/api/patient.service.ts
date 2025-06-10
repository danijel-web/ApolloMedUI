import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiResponse } from '@shared/models/api-response.model';
import { Appointment } from '@shared/models/appointment.model';
import { environment } from '@web/environments/environment';
import { Observable } from 'rxjs';
import { WorkListItem } from '@shared/models/WorkListItem.model';
import { PatientVisit } from '@shared/models/PatientVisit.model';

@Injectable({
  providedIn: 'root'
})
export class PatientService {

  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl || '';

  constructor() { }


  submitVisitEvent(event: Appointment): Observable<ApiResponse<any>> {
    const url = `${this.apiUrl}/Patient/visit-event`;
    return this.http.post<ApiResponse<any>>(url, event);
  }

  getWorkList(date?: string): Observable<ApiResponse<WorkListItem[]>> {
    const url = `${this.apiUrl}/Patient/worklist`;
    const options = date ? { params: { date } } : {};
    return this.http.get<ApiResponse<WorkListItem[]>>(url, options);
  }

  getMonthlyVisitEvents(date: string): Observable<ApiResponse<PatientVisit[]>> {
    return this.http.get<ApiResponse<PatientVisit[]>>(
      `${this.apiUrl}/Patient/monthly-visit-events?date=${date}`
    );
  }

  // Note's Drawer

  addNoteToAppointment(appointmentId: string, comment: string) {
    const url = `${this.apiUrl}/Appointment/add-notes`;
    return this.http.post<ApiResponse<any>>(url, {
      appointmentId,
      comment
    });
  }
}
