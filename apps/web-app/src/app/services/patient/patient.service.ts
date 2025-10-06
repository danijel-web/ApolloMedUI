import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map, switchMap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { dummyPatients, dummyPatientBriefs, dummyPatientReviews, dummyPatientAppointments, dummyDraftData } from '../../utils/dummy';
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

export interface Specialty {
  specialtyId: string;
  patientId?: string;
  appointmentId?: string;
  practitionerId?: string;
  specialtyCode: string;
  specialtyName: string;
  specialtyColor: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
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
  patientId: string;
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

// Unified Patient Events Interfaces
export interface PatientEventViewModel {
  id: string; // Guid serialized as string
  type: string;
  timestamp: string; // DateTime serialized as string
  title: string;
  payload: any; // Changed to any to handle the dynamic payload structure
}

// Visit Note Payload Interface
export interface VisitNotePayload {
  id: string;
  patientEventVisitNotesId: string;
  patientId: string;
  appointmentId: string;
  practitionerId: string;
  visitSummary: string;
  diagnosis: string;
  assessmentAndPlan: string;
  additionalNotes: string;
  medicalHistory: string;
  currentStatus: string;
  plan: string;
  icd: string;
  procedures: string;
  isChecked: boolean;
  createdAt: string;
  updatedAt: string;
  // Additional fields that might be present
  doctorName?: string;
  note?: string;
  eventType?: string;
}

// Lab Referral Payload Interface
export interface LabReferralPayload {
  id: string;
  patientId: string;
  appointmentId: string;
  practitionerId: string;
  testName: string;
  testResults: string;
  normalRange: string;
  unit: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  // Additional fields
  doctorName?: string;
  note?: string;
  eventType?: string;
}

// Imaging Payload Interface
export interface ImagingPayload {
  id: string;
  patientId: string;
  appointmentId: string;
  practitionerId: string;
  imagingType: string;
  findings: string;
  impression: string;
  recommendation: string;
  createdAt: string;
  updatedAt: string;
  // Additional fields
  doctorName?: string;
  note?: string;
  eventType?: string;
}

export interface PagedEventsResponse {
  events: PatientEventViewModel[];
  nextCursor: string | null;
  totalCount?: number;
  pageSize: number;
  hasMore: boolean;
}

// Type-specific event interfaces for better type safety
export interface VisitNoteEvent {
  id: string;
  type: 'VisitNote';
  timestamp: string;
  title: string;
  payload: VisitNotePayload;
}

export interface LabReferralEvent {
  id: string;
  type: 'LabReferral';
  timestamp: string;
  title: string;
  payload: LabReferralPayload;
}

export interface ImagingEvent {
  id: string;
  type: 'Imaging';
  timestamp: string;
  title: string;
  payload: ImagingPayload;
}

// Union type for all event types
export type TypedPatientEvent = VisitNoteEvent | LabReferralEvent | ImagingEvent;

interface ApiResponse<T> {
  data: T;
}

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  private apiUrl = `${environment.apiBaseUrl}/Patient`;
  private patientEventVisitUrl = `${environment.apiBaseUrl}/PatientEventVisit`;

  constructor(private http: HttpClient) {}

  getPatientInfo(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/basic-info/${patientId}`).pipe(
      map(response => response.data || {})
    );
  }

  getPatients(searchTerm?: string, sortBy?: string, desc?: boolean): Observable<Patient[]> {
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


  getPatientBrief(patientId: string): Observable<PatientBrief> {
    return this.http.get<ApiResponse<PatientBrief>>(`${this.apiUrl}/by-patient-id-with-visit/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientReview(patientId: string): Observable<PatientDto | undefined> {
    const review = dummyPatientReviews.find(p => p.patientId === patientId);
    return new Observable(observer => {
      observer.next(review);
      observer.complete();
    });
  }


  getRecentPatients(userId: string, search?: string, after?: string, before?: string): Observable<any> {
    let params = new HttpParams();
    params = params.set('userId', userId);
    
    if (search) {
      params = params.set('search', search);
    }
    
    if (after) {
      params = params.set('after', after);
    }
    
    if (before) {
      params = params.set('before', before);
    }

    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/recent`, { params }).pipe(
      map(response => response.data)
    );
  }


  getPatientAppointments(patientId: string, departmentCode?: string): Observable<PatientAppointment[]> {
    // For demo, assign appointments by patientId: odd id gets first, even id gets second
    let appointments: any[] = [];
    appointments = dummyPatientAppointments.filter(a => a.patientId === patientId);

    // Filter by department code if provided
    if (departmentCode) {
      appointments = appointments.filter(a => {
        // Extract department code from doctorDepartment string (e.g., "CARDIOLOGY (KAR)" -> "KAR")
        const deptCode = a.doctorDepartment?.match(/\(([^)]+)\)/)?.[1];
        return deptCode === departmentCode;
      });
    }

    return new Observable(observer => {
      observer.next(appointments);
      observer.complete();
    });
  }

  getAppointmentById(appointmentId: string): Observable<any> {
    return this.http.get<any>(`${environment.apiBaseUrl}/Appointment/${appointmentId}`);
  }

  getDraftData(eventId: string): Observable<any> {
    const draft = dummyDraftData.find(d => d.draftId === eventId);
    return new Observable(observer => {
      observer.next(draft);
      observer.complete();
    });
  }

  submitVisitEvent(event: CreateAppointmentDto): Observable<ApiResponse<any>> {
    const url = `${this.apiUrl}/visit-event`;
    return this.http.post<ApiResponse<any>>(url, event);
  }
  // createAppointment(appointment: CreateAppointmentDto): Observable<ApiResponse<any>> {
  //     return this.http.post<ApiResponse<any>>(this.apiUrl, appointment);
  //   }

  savePatientInfo(patientInfo: any): Observable<ApiResponse<any>> {
    const url = `${this.apiUrl}/basic-info`;
    return this.http.put<ApiResponse<any>>(url, patientInfo);
  }

  getPatientContacts(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/persons/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientOrganizations(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/organizations/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  savePatientContacts(contacts: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/persons/bulk`, contacts);
  }

  savePatientOrganizations(organizations: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/organizations/bulk`, organizations);
  }

  getPatientDisclusures(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/disclosure/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientConsents(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/consent/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  getPatientEmailConsents(patientId: string): Observable<any> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/sms-email-consent/${patientId}`).pipe(
      map(response => response.data)
    );
  }

  savePatientDisclusures(disclusures: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/disclosure`, disclusures);
  }

  savePatientConsents(consents: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/consent`, consents);
  }

  savePatientEmailConsents(emailConsents: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/sms-email-consent`, emailConsents);
  }

  savePatientExpressionsOfWill(expressionsOfWill: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}`, expressionsOfWill);
  }

  getPatientExpressionsOfWill(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/expressions/${patientId}`);
  }

  savePatientProhibitions(prohibitions: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/prohibition`, prohibitions);
  }

  getPatientProhibitions(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/prohibition/${patientId}`);
  }

  savePatientPrescriptionRelatedRestrictions(prescriptionRelatedRestrictions: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/prescription-restriction`, prescriptionRelatedRestrictions);
  }

  getPatientPrescriptionRelatedRestrictions(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/prescription-restriction/${patientId}`);
  }

  savePatientOtherInfo(otherInfo: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/other-info`, otherInfo);
  }
  
  getPatientOtherInfo(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/other-info/${patientId}`);
  }

  getPractitioners(): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${environment.apiBaseUrl}/Practitioner/list`);
  }

  savePatientResponsibleNursesDoctors(responsibleNursesDoctors: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/clinicians/bulk`, responsibleNursesDoctors);
  }

  getPatientResponsibleNursesDoctors(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/clinicians/list/${patientId}`);
  }

  getClientGroupId(temp: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/client-groups/resolve`, temp);
  }

  getPatientClientGroups(patientId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.apiUrl}/client-groups/${patientId}`);
  }

  savePatientClientGroups(clientGroups: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.apiUrl}/client-groups/bulk`, clientGroups);
  }

  // Specialty endpoints (from PatientEventVisitController)
  getSpecialties(): Observable<Specialty[]> {
    return this.http.get<Specialty[]>(`${environment.apiBaseUrl}/PatientEventVisit/specialty`);
  }

  // Unified Patient Events endpoint
  getPatientEvents(patientId: string, cursor?: string, pageSize: number = 10): Observable<PagedEventsResponse> {
    let params = new HttpParams();
    
    if (cursor) {
      params = params.set('cursor', cursor);
    }
    
    params = params.set('pageSize', pageSize.toString());

    return this.http.get<PagedEventsResponse>(`${environment.apiBaseUrl}/PatientEventVisit/patient/${patientId}/events`, { params });
  }

  // Type-specific mapper functions
  mapToTypedEvent(event: PatientEventViewModel): TypedPatientEvent | null {
    switch (event.type) {
      case 'VisitNote':
        return this.mapToVisitNoteEvent(event);
      case 'LabReferral':
        return this.mapToLabReferralEvent(event);
      case 'Imaging':
        return this.mapToImagingEvent(event);
      default:
        console.warn('Unknown event type:', event.type, 'for event:', event.id);
        return null;
    }
  }

  private mapToVisitNoteEvent(event: PatientEventViewModel): VisitNoteEvent {
    return {
      id: event.id,
      type: 'VisitNote',
      timestamp: event.timestamp,
      title: event.title,
      payload: event.payload as VisitNotePayload
    };
  }

  private mapToLabReferralEvent(event: PatientEventViewModel): LabReferralEvent {
    return {
      id: event.id,
      type: 'LabReferral',
      timestamp: event.timestamp,
      title: event.title,
      payload: event.payload as LabReferralPayload
    };
  }

  private mapToImagingEvent(event: PatientEventViewModel): ImagingEvent {
    return {
      id: event.id,
      type: 'Imaging',
      timestamp: event.timestamp,
      title: event.title,
      payload: event.payload as ImagingPayload
    };
  }

  // Helper method to get typed events from response
  getTypedEvents(events: PatientEventViewModel[]): TypedPatientEvent[] {
    return events
      .map(event => this.mapToTypedEvent(event))
      .filter((event): event is TypedPatientEvent => event !== null);
  }

  // Helper method to filter events by type
  getEventsByType(events: PatientEventViewModel[], type: 'VisitNote' | 'LabReferral' | 'Imaging'): TypedPatientEvent[] {
    return events
      .filter(event => event.type === type)
      .map(event => this.mapToTypedEvent(event))
      .filter((event): event is TypedPatientEvent => event !== null);
  }

  // Helper method to get visit notes only
  getVisitNotes(events: PatientEventViewModel[]): VisitNoteEvent[] {
    return events
      .filter(event => event.type === 'VisitNote')
      .map(event => this.mapToVisitNoteEvent(event));
  }

  // Helper method to get lab referrals only
  getLabReferrals(events: PatientEventViewModel[]): LabReferralEvent[] {
    return events
      .filter(event => event.type === 'LabReferral')
      .map(event => this.mapToLabReferralEvent(event));
  }

  // Helper method to get imaging results only
  getImagingResults(events: PatientEventViewModel[]): ImagingEvent[] {
    return events
      .filter(event => event.type === 'Imaging')
      .map(event => this.mapToImagingEvent(event));
  }

  savePatientPrescription(prescription: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/prescription`, prescription);
  }

  getPatientPrescription(prescriptionId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/prescription/appointment/${prescriptionId}`);
  }

  createMedicalCertificateA(medicalCertificateA: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate`, medicalCertificateA);
  }

  getMedicalCertificateA(medicalCertificateAId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate/appointment/${medicalCertificateAId}`);
  }

  createMedicalCertificateB(medicalCertificateB: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-b`, medicalCertificateB);
  }

  getMedicalCertificateB(medicalCertificateBId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-b/appointment/${medicalCertificateBId}`);
  }

  createMedicalCertificateC(medicalCertificateC: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-c`, medicalCertificateC);
  }

  getMedicalCertificateC(medicalCertificateCId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-c/appointment/${medicalCertificateCId}`);
  }

  createMedicalCertificateD(medicalCertificateD: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-d`, medicalCertificateD);
  }

  getMedicalCertificateD(medicalCertificateDId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/certificate-d/appointment/${medicalCertificateDId}`);
  }

  savePatientReferral(referral: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}`, referral);
  }

  getPatientReferral(referralId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/referral/appointment/${referralId}`);
  }


  savePatientExaminationTreatmentKela(examinationTreatmentKela: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/kela-charged-form`, examinationTreatmentKela);
  }

  getPatientExaminationTreatmentKela(examinationTreatmentKelaId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/kela-charged-form/appointment/${examinationTreatmentKelaId}`);
  }

  savePatientInvoice(invoice: any): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/invoice`, invoice);
  }

  getPatientInvoice(invoiceId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/invoice/Patient/${invoiceId}`);
  }

  savePatientMedication(medication: any): Observable<ApiResponse<any>> {
    const id = medication.prescribedByPractitionerId;
    return this.http.post<ApiResponse<any>>(`${this.patientEventVisitUrl}/${id}/medications`, medication);
  }

  getPatientMedication(appointmentId: string): Observable<ApiResponse<any>> {
    return this.http.get<ApiResponse<any>>(`${this.patientEventVisitUrl}/medications/appointment/${appointmentId}`);
  }
  
}