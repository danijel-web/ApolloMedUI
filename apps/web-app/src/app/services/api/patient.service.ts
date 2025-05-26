import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ApiResponse } from '@shared/models/api-response.model';
import { Appointment } from '@shared/models/appointment.model';
import { environment } from '@web/environments/environment';
import { Observable } from 'rxjs';
import { WorkListItem } from '@shared/models/WorkListItem.model';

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

  getWorkList(): Observable<ApiResponse<WorkListItem[]>> {
  const url = `${this.apiUrl}/Patient/worklist`;
  return this.http.get<ApiResponse<WorkListItem[]>>(url);
}

}
