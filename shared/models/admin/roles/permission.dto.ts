/**
 * Interface mirroring PermissionDto from backend
 */
export interface PermissionDto {
  id: number;
  featureName: string;
  actionName: string;
  permissionCode: string;
  description?: string;
}

/**
 * Interface mirroring PermissionGroupDto from backend
 */
export interface PermissionGroupDto {
  featureName: string;
  permissions: PermissionDto[];
}

/**
 * Interface mirroring UpdateRolePermissionsDto from backend
 */
export interface UpdateRolePermissionsDto {
  permissionIds: number[];
}