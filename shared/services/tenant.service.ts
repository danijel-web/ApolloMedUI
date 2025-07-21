import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

export interface TenantInfo {
  tenantId: string;
  name: string;
  subdomain: string;
  customDomain?: string;
}

// Simplified multi-tenant configuration interface
export interface MultiTenantConfig {
  enabled: boolean;
  strategy: 'subdomain' | 'path' | 'header';
  hostDomains: string[]; // Array of host domains that should be treated as non-tenant
  appType?: 'web-app' | 'admin-portal'; // Explicitly set from environment
}

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private tenantSubject = new BehaviorSubject<TenantInfo | null>(null);
  public tenant$ = this.tenantSubject.asObservable();
  
  // Store tenant ID separately for easy access
  private currentTenantId: string | null = null;
  private config: MultiTenantConfig | null = null;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeTenant();
    }
  }

  // Initialize method to be called from app component with environment config
  initialize(config: MultiTenantConfig): void {
    this.config = config;
    if (isPlatformBrowser(this.platformId)) {
      this.resolveTenant();
    }
  }

  private initializeTenant(): void {
    // For SSR compatibility, defer resolution until environment is injected
    // This will be called from app component with proper environment
  }

  private resolveTenant(): void {
    if (!isPlatformBrowser(this.platformId) || !this.config || !this.config.enabled) {
      return;
    }


    // Development overrides - check first
    const devTenant = this.checkDevelopmentOverride();
    if (devTenant) {
      this.setTenant({
        tenantId: devTenant,
        name: `Dev Tenant ${devTenant}`,
        subdomain: devTenant
      });
      return;
    }

    const hostname = window.location.hostname;
    const port = window.location.port;
    const fullHost = port ? `${hostname}:${port}` : hostname;
    
    
    // Check if this is a known host domain
    if (this.isHostDomain(fullHost)) {
      this.currentTenantId = null;
      this.tenantSubject.next(null);
      return;
    }

    // Extract tenant using the configured strategy
    const tenantId = this.extractTenantFromHost(fullHost);
    if (tenantId) {
      this.setTenant({
        tenantId: tenantId,
        name: tenantId,
        subdomain: tenantId,
        customDomain: fullHost
      });
      return;
    }

    // Default: treat as host if no tenant could be resolved
    this.currentTenantId = null;
    this.tenantSubject.next(null);
  }

  private checkDevelopmentOverride(): string | null {
    if (!this.isDevelopment()) {
      return null;
    }

    // Check URL parameter first
    const urlParams = new URLSearchParams(window.location.search);
    const tenantOverride = urlParams.get('tenant');
    if (tenantOverride) {
      return tenantOverride;
    }

    // Check localStorage for persisted dev tenant
    const storedTenant = localStorage.getItem('dev-tenant');
    if (storedTenant) {
      return storedTenant;
    }

    return null;
  }

  private isHostDomain(fullHost: string): boolean {
    if (!this.config) {
      return false;
    }
    
    
    // Check if the current host matches any configured host domain
    const isHost = this.config.hostDomains.some(hostDomain => {
      // Exact match
      if (fullHost === hostDomain) {
        return true;
      }
      
      // Check if it's a subdomain of a host domain (for www.domain.com scenarios)
      if (fullHost.endsWith(`.${hostDomain}`)) {
        // Only treat as host if it's www.hostdomain or similar known prefixes
        const prefix = fullHost.replace(`.${hostDomain}`, '');
        const isKnownPrefix = ['www', 'admin'].includes(prefix);
        return isKnownPrefix;
      }
      
      return false;
    });
    
    return isHost;
  }

  private extractTenantFromHost(fullHost: string): string | null {
    if (!this.config) return null;

    // For subdomain strategy, try to extract tenant from each host domain
    for (const hostDomain of this.config.hostDomains) {
      if (fullHost.endsWith(`.${hostDomain}`)) {
        // Extract the subdomain part
        const subdomain = fullHost.replace(`.${hostDomain}`, '');
        
        // Skip known non-tenant prefixes
        if (['www', 'admin', 'api', 'auth'].includes(subdomain)) {
          continue;
        }
        
        return subdomain;
      }
    }

    // Fallback: if not matching any host domain, assume first part is tenant
    // This handles cases like 'tenant.unknowndomain.com'
    const parts = fullHost.split('.');
    if (parts.length > 1) {
      const potentialTenant = parts[0];
      // Skip if it looks like a host domain itself
      if (!this.config.hostDomains.includes(potentialTenant)) {
        return potentialTenant;
      }
    }

    return null;
  }

  private setTenant(tenant: TenantInfo): void {
    this.currentTenantId = tenant.tenantId;
    this.tenantSubject.next(tenant);
  }

  getCurrentTenant(): TenantInfo | null {
    return this.tenantSubject.value;
  }

  getTenantId(): string | null {
    return this.currentTenantId;
  }

  isHostContext(): boolean {
    return this.currentTenantId === null;
  }

  isTenantContext(): boolean {
    return this.currentTenantId !== null;
  }

  // For development - allow switching tenants
  setDevelopmentTenant(tenantId: string | null): void {
    if (!this.isDevelopment()) {
      console.warn('[TenantService] setDevelopmentTenant only works in development mode');
      return;
    }

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (tenantId) {
      localStorage.setItem('dev-tenant', tenantId);
      this.setTenant({
        tenantId: tenantId,
        name: `Tenant ${tenantId}`,
        subdomain: tenantId
      });
    } else {
      localStorage.removeItem('dev-tenant');
      this.currentTenantId = null;
      this.tenantSubject.next(null);
    }
  }

  private isDevelopment(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    
    // Check if running on localhost or development environment
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1' ||
           window.location.hostname.includes('dev.');
  }

  // Helper method to get tenant-aware API URLs (legacy support)
  getTenantAwareUrl(baseUrl: string): string {
    if (this.isDevelopment() && this.currentTenantId) {
      // In development, append tenant as query parameter
      const separator = baseUrl.includes('?') ? '&' : '?';
      return `${baseUrl}${separator}tenant=${this.currentTenantId}`;
    }
    return baseUrl;
  }

  // Get current application type from configuration
  getCurrentApp(): 'web-app' | 'admin-portal' | 'unknown' {
    if (!this.config || !this.config.appType) {
      return 'unknown';
    }
    return this.config.appType;
  }
}