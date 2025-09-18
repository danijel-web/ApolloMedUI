/**
 * Laboratory Referral ViewModel interface matching the backend LaboratoryReferralViewModel
 */
export interface LaboratoryReferralViewModel {
  id?: string;
  patientId: string;
  appointmentId?: string;
  orderedTests: string;
  sampleCollectionTime: Date | string;
  sampleCollectionSite?: string;
  referralType: string; // Single / Series / Duration
  unit?: string;
  priority?: string;
  instructions?: string;
  additionalInformation: string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  // Frontend-only properties
  selectedTestOrder?: string[];
  laboratoryTestOptions?: any[];
  sampleCollectionOptions?: any[];
}

/**
 * Request model for creating a new laboratory referral
 */
export interface CreateLaboratoryReferralRequest {
  patientId: string;
  appointmentId?: string;
  orderedTests: string;
  sampleCollectionTime: Date | string;
  sampleCollectionSite?: string;
  referralType: string;
  unit?: string;
  priority?: string;
  instructions?: string;
  additionalInformation: string;
}

/**
 * Response model for laboratory referral operations
 */
export interface LaboratoryReferralResponse {
  id: string;
  patientId: string;
  appointmentId?: string;
  orderedTests: string;
  sampleCollectionTime: Date | string;
  sampleCollectionSite?: string;
  referralType: string;
  unit?: string;
  priority?: string;
  instructions?: string;
  additionalInformation: string;
  createdAt: Date | string;
  updatedAt?: Date | string;
}
