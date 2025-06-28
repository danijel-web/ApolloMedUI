import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { TenantService } from '../services/tenant.service';

// API configuration interface
export interface ApiConfig {
  baseUrl: string;
  alternativeUrls?: string[];
}

@Injectable()
export class TenantInterceptor implements HttpInterceptor {
  private apiConfig: ApiConfig | null = null;

  constructor(
    private tenantService: TenantService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  // Initialize method to be called from app component with environment config
  initialize(apiConfig: ApiConfig): void {
    this.apiConfig = apiConfig;
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Don't add tenant headers for external URLs
    if (!this.isInternalRequest(req.url)) {
      return next.handle(req);
    }

    const tenantId = this.tenantService.getTenantId();
    
    // If no tenant context (host request), proceed without tenant headers
    if (!tenantId) {
      return next.handle(req);
    }

    // Clone the request and add tenant context
    let tenantReq = req;

    // Add tenant header for all environments
    tenantReq = req.clone({
      setHeaders: {
        'X-Tenant-Id': tenantId
      }
    });

    // In development, also add tenant as query parameter for easier debugging
    if (this.isDevelopment()) {
      try {
        const url = new URL(req.url, window.location.origin);
        
        // Only add if not already present
        if (!url.searchParams.has('tenant')) {
          url.searchParams.append('tenant', tenantId);
          
          tenantReq = tenantReq.clone({
            url: url.toString()
          });
        }
      } catch (error) {
        // If URL parsing fails, continue without query parameter
      }
    }

    
    return next.handle(tenantReq);
  }

  private isInternalRequest(url: string): boolean {
    // If API config is not initialized, use basic fallback
    if (!this.apiConfig) {
      return this.isBasicInternalRequest(url);
    }

    // Check against configured API base URL
    if (url.includes(this.apiConfig.baseUrl) || url.startsWith(this.apiConfig.baseUrl)) {
      return true;
    }

    // Check against alternative URLs if provided
    if (this.apiConfig.alternativeUrls) {
      for (const altUrl of this.apiConfig.alternativeUrls) {
        if (url.includes(altUrl) || url.startsWith(altUrl)) {
          return true;
        }
      }
    }

    // Check for relative API URLs
    if (url.startsWith('/api/') || url.includes('/api/')) {
      return true;
    }

    return false;
  }

  private isBasicInternalRequest(url: string): boolean {
    // Fallback logic when API config is not available
    return url.includes('/api/') || url.startsWith('/api/');
  }

  private isDevelopment(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1';
  }
}