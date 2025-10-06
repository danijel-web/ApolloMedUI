export interface VisitNoteType {
  visitNoteTypeId: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface ICDCode {
  icdCodeId: string;
  code: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface ProcedureCode {
  procedureCodeId: string;
  code: string;
  description: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface PatientEventVisitNotes {
  id?: string;
  patientId: string;
  patientName?: string;
  appointmentId?: string;
  practitionerId: string;
  practitionerName?: string;
  visitNoteTypeId?: string;
  visitNoteTypeName?: string;
  visitNoteType?: string; // Comma-separated visit note types from backend
  visitSummary?: string;
  diagnosis?: string;
  assessment_N_Plan?: string;
  additionalNotes?: string;
  medicalHistory?: string;
  currentStatus?: string;
  plan?: string;
  icd?: string;
  procedures?: string;
  reasonForVisit?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateVisitNoteRequest {
  id?: string; // Optional ID for updates
  patientId: string;
  appointmentId?: string;
  practitionerId: string;
  patientName: string;
  reasonForVisit: string;
  medicalHistory: string;
  currentStatus: string;
  plan: string;
  diagnosis: string; // Selected ICD codes as text
  procedures: string; // Selected procedure codes as text
  visitNoteType: string; // Selected visit note types as text
  visitNoteTypeIds: string[];
  icdCodeIds: string[];
  procedureCodeIds: string[];
}
