/**
 * Interface mirroring RoleDto from backend
 */
export interface RoleDto {
  id: string;
  name: string;
  // description?: string; // Add if used
}

export interface UserDto {
  id: string;
  name: string;
  // description?: string; // Add if used
}

/**
 * Interface mirroring RoleCreateDto from backend
 */
export interface RoleCreateDto {
  name: string;
  // description?: string; // Add if used
}

/**
 * Interface mirroring RoleUpdateDto from backend
 */
export interface RoleUpdateDto {
  name: string;
  // description?: string; // Add if used
}