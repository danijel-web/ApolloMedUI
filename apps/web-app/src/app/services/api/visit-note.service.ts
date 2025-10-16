import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '@web/environments/environment';
import { 
  VisitNoteType, 
  ICDCode, 
  ProcedureCode, 
  PatientEventVisitNotes,
  CreateVisitNoteRequest 
} from '@shared/models/visit-note.model';
import { ApiResponse } from '@shared/models/api-response.model';

@Injectable({
  providedIn: 'root'
})
export class VisitNoteService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/PatientEventVisit`;

  // Visit Note Types
  getVisitNoteTypes(): Observable<VisitNoteType[]> {
    return this.http.get<ApiResponse<VisitNoteType[]>>(`${this.apiUrl}/visit-note-types`).pipe(
      map(response => response.data || [])
    );
  }

  createVisitNoteType(visitNoteType: VisitNoteType): Observable<VisitNoteType> {
    return this.http.post<ApiResponse<VisitNoteType>>(`${this.apiUrl}/visit-note-types`, visitNoteType).pipe(
      map(response => response.data!)
    );
  }

  // ICD Codes
  getICDCodes(): Observable<ICDCode[]> {
    return this.http.get<ApiResponse<ICDCode[]>>(`${this.apiUrl}/icd-codes`).pipe(
      map(response => response.data || [])
    );
  }

  searchICDCodes(searchTerm: string): Observable<ICDCode[]> {
    return this.http.get<ApiResponse<ICDCode[]>>(`${this.apiUrl}/icd-codes/search`, {
      params: { searchTerm }
    }).pipe(
      map(response => response.data || [])
    );
  }

  createICDCode(icdCode: ICDCode): Observable<ICDCode> {
    return this.http.post<ApiResponse<ICDCode>>(`${this.apiUrl}/icd-codes`, icdCode).pipe(
      map(response => response.data!)
    );
  }

  // Procedure Codes
  getProcedureCodes(): Observable<ProcedureCode[]> {
    return this.http.get<ApiResponse<ProcedureCode[]>>(`${this.apiUrl}/procedure-codes`).pipe(
      map(response => response.data || [])
    );
  }

  searchProcedureCodes(searchTerm: string): Observable<ProcedureCode[]> {
    return this.http.get<ApiResponse<ProcedureCode[]>>(`${this.apiUrl}/procedure-codes/search`, {
      params: { searchTerm }
    }).pipe(
      map(response => response.data || [])
    );
  }

  createProcedureCode(procedureCode: ProcedureCode): Observable<ProcedureCode> {
    return this.http.post<ApiResponse<ProcedureCode>>(`${this.apiUrl}/procedure-codes`, procedureCode).pipe(
      map(response => response.data!)
    );
  }

  // Patient Event Visit Notes
  createVisitNote(visitNote: CreateVisitNoteRequest): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/notes`, visitNote);
  }

  updateVisitNote(id: string, visitNote: CreateVisitNoteRequest): Observable<ApiResponse<any>> {
    return this.http.put<ApiResponse<any>>(`${this.apiUrl}/notes/${id}`, visitNote);
  }

  getVisitNotesByAppointment(appointmentId: string): Observable<PatientEventVisitNotes[]> {
    return this.http.get<ApiResponse<PatientEventVisitNotes[]>>(`${this.apiUrl}/notes/appointment/${appointmentId}`).pipe(
      map(response => response.data || [])
    );
  }
}
