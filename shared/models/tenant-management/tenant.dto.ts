/**
 * Data transfer objects for tenant management
 * These interfaces mirror the backend DTOs
 */

export interface TenantListDto {
  tenantId: number;
  tenantName: string;
  subdomain: string;
  isActive: boolean;
  planType?: string;
  contactEmail?: string;
  createdDate: Date;
  isDatabaseProvisioned: boolean;
  userCount?: number;
}

export interface TenantDto {
  tenantId: number;
  tenantName: string;
  databaseName: string;
  subdomain: string;
  customDomain?: string;
  connectionString?: string;
  contactEmail?: string;
  contactPhone?: string;
  planType?: string;
  isActive: boolean;
  createdDate: Date;
  modifiedDate?: Date;
  createdBy?: string;
  modifiedBy?: string;
  isDatabaseProvisioned: boolean;
}

export interface CreateTenantDto {
  tenantName: string;
  subdomain: string;
  databaseName?: string;
  connectionString?: string;
  contactEmail?: string;
  contactPhone?: string;
  planType?: string;
  isActive: boolean;
  customDomain?: string;
}

export interface UpdateTenantDto {
  tenantName: string;
  databaseName: string;
  connectionString?: string;
  contactEmail?: string;
  contactPhone?: string;
  planType?: string;
  isActive: boolean;
  customDomain?: string;
}

export interface TenantStatisticsDto {
  tenantId: number;
  userCount: number;
  activeUserCount: number;
  isDatabaseProvisioned: boolean;
  lastActivityDate?: Date;
  databaseSizeBytes: number;
  databaseSizeFormatted: string;
}

export interface SubdomainAvailabilityRequest {
  subdomain: string;
  excludeTenantId?: number;
}

export interface TenantStatusUpdateRequest {
  isActive: boolean;
}