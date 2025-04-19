/**
 * Represents a standardized successful response format for the API.
 */
export interface ApiResponse<T = any> { // Default T to any if type isn't always known/needed
  success: true; // Always true for successful responses
  message?: string | null; // Optional success message
  data?: T | null; // The actual data payload
}

/**
 * Non-generic version for simple success messages without data.
 */
export interface ApiResponseSimple {
  success: true;
  message?: string | null;
}