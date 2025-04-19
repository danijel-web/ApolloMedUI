/**
 * Represents a standardized error response format for the API.
 */
export interface ApiErrorResponse {
  statusCode: number;
  message: string;
  details?: any | null; // Can be string, object (e.g., validation errors), etc.
  success: false; // Explicitly add success: false for easier type guarding
}