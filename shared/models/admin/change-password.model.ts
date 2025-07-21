export interface ChangePasswordRequest {
  userId: string;
  newPassword: string;
  confirmPassword: string;
} 