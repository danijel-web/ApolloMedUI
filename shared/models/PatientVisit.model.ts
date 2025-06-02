export interface PatientVisit {
  fullName: string;
  birthDate: string;
  patientId: string;
  eventType: string;
  visitReason: string;
  status: 'Draft' | 'Completed' | 'Approved';
  doctor: string;
  visitDate: string;
  notes: string;
}
