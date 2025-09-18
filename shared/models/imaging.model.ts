/**
 * Imaging ViewModel interface matching the backend ImagingViewModel
 */
export interface ImagingViewModel {
  id?: string;
  patientId: string;
  appointmentId?: string;
  unit?: string;
  urgency: string;
  examination: string;
  isPregnant?: boolean;
  notes?: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  // Frontend-only properties
  imagingReferralOptions?: string[];
  radiologicalExaminationOptions?: any[];
  radiologicalExamination?: string[];
  imagingReferral?: string;
  urgencyExamination?: string;
  isThePatientPregnant?: string;
  text?: string;
}

/**
 * Request model for creating a new imaging referral
 */
export interface CreateImagingRequest {
  patientId: string;
  appointmentId?: string;
  unit?: string;
  urgency: string;
  examination: string;
  isPregnant?: boolean;
  notes?: string;
}

/**
 * Response model for imaging operations
 */
export interface ImagingResponse {
  id: string;
  patientId: string;
  appointmentId?: string;
  unit?: string;
  urgency: string;
  examination: string;
  isPregnant?: boolean;
  notes?: string;
  createdAt: Date | string;
  updatedAt?: Date | string;
}
