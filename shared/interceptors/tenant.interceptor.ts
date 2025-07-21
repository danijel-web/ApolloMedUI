import { Injectable, Inject, PLATFORM_ID, InjectionToken } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';
import { TenantService } from '../services/tenant.service';

export const AUTH_CONFIG = new InjectionToken<{issuer: string}>('auth.config');

@Injectable()
export class TenantInterceptor implements HttpInterceptor {

  constructor(
    private tenantService: TenantService,
    @Inject(PLATFORM_ID) private platformId: Object,
    @Inject(AUTH_CONFIG) private authConfig: {issuer: string}
  ) {}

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
    // Check for relative API URLs (this covers most cases)
    if (url.startsWith('/api/') || url.includes('/api/')) {
      return true;
    }

    // For absolute URLs, check if it's our API endpoints
    if (isPlatformBrowser(this.platformId)) {
      try {
        const requestUrl = new URL(url, window.location.origin);
        
        // Exclude IdentityServer URLs - they should not have tenant headers
        if (requestUrl.origin === this.authConfig.issuer) {
          return false;
        }
        
        // Only include if it's same origin AND contains /api/
        const currentOrigin = window.location.origin;
        if (requestUrl.origin === currentOrigin && requestUrl.pathname.includes('/api/')) {
          return true;
        }
      } catch (e) {
        // If URL parsing fails, treat as external
        return false;
      }
    }

    return false;
  }

  private isDevelopment(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    
    return window.location.hostname === 'localhost' || 
           window.location.hostname === '127.0.0.1';
  }
}