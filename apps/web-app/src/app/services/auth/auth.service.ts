import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { authConfig } from './auth-config';
import { TenantService } from '@shared/services/tenant.service';

interface IdTokenClaims {
  sub: string;
  [key: string]: unknown;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _userProfile: any;
  private isAuthenticatedSubject$ = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject$.asObservable();

  private isDoneLoadingSubject$ = new BehaviorSubject<boolean>(false);
  public isDoneLoading$ = this.isDoneLoadingSubject$.asObservable();

  private oauthService: OAuthService = inject(OAuthService);
  private platformId = inject(PLATFORM_ID);
  private tenantService: TenantService = inject(TenantService);

  private readonly STORAGE_KEY = 'id_token_claims_obj';
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  constructor() {
    // Constructor should be lightweight
    if (!isPlatformBrowser(this.platformId)) {
      this.isDoneLoadingSubject$.next(true);
      this.isAuthenticatedSubject$.next(false);
    }
  }

  // AuthStorage-like helper methods
  private getIdTokenClaims(): IdTokenClaims | null {
    if (!this.isBrowser) return null;

    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.sub === 'string') {
        return parsed as IdTokenClaims;
      }

      return null;
    } catch {
      return null;
    }
  }

  private setIdTokenClaims(claims: IdTokenClaims): void {
    if (this.isBrowser) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(claims));
    }
  }

  private clearIdTokenClaims(): void {
    if (this.isBrowser) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  getSub(): string | null {
    const claims = this.getIdTokenClaims();
    return claims?.sub ?? null;
  }

  login() {
    if (isPlatformBrowser(this.platformId)) {
      // Pass tenant context as additional parameter
      const tenantId = this.tenantService.getTenantId();
      const additionalParams: any = {};

      if (tenantId) {
        // Add tenant hint to OAuth flow
        additionalParams['tenant'] = tenantId;
      } else {
        // Fallback: extract tenant from hostname if service failed
        if (window.location.hostname.includes('.')) {
          const parts = window.location.hostname.split('.');
          if (parts[0] !== 'localhost' && parts[0] !== 'www') {
            additionalParams['tenant'] = parts[0];
          }
        }
      }

      // Set custom query parameters to ensure tenant parameter is included
      if (additionalParams.tenant) {
        this.oauthService.customQueryParams = { tenant: additionalParams.tenant };
      }

      this.oauthService.initCodeFlow(additionalParams);
    }
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      // Use logOut with proper configuration instead of revokeTokenAndLogout
      this.oauthService.logOut();
      this.isAuthenticatedSubject$.next(false);
      this._userProfile = null;
    }
  }

  get accessToken(): string {
    if (!isPlatformBrowser(this.platformId)) return '';
    try {
      return this.oauthService.getAccessToken();
    } catch (e) {
      console.error("Error getting access token:", e);
      return '';
    }
  }

  get identityClaims(): any {
    if (!isPlatformBrowser(this.platformId)) return null;
    try {
      return this.oauthService.getIdentityClaims();
    } catch (e) {
      console.error("Error getting identity claims:", e); // Keep error logs
      return null;
    }
  }

  get userProfile(): any {
    return this._userProfile;
  }

  private loadUserProfile() {
    this.oauthService.loadUserProfile().then(profile => {
      this._userProfile = profile;
      this.isAuthenticatedSubject$.next(true);

      const claims = this.identityClaims;
      if (claims && claims.sub) {
        this.setIdTokenClaims(claims);
      }
    }).catch(err => {
      console.error('Error loading user profile:', err); // Keep error logs
      this.isAuthenticatedSubject$.next(false);
    });
  }

  isLoggedIn(): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }
    try {
      return this.oauthService.hasValidAccessToken();
    } catch (e) {
      console.error("Error checking login status:", e); // Keep error logs
      return false;
    }
  }

  public async initializeAuth(): Promise<void> {
    // console.log('[AuthService - initializeAuth START] Running in browser');
    this.isDoneLoadingSubject$.next(false);

    try {
      // console.log('[AuthService - initializeAuth] Configuring OAuthService...');
      this.oauthService.configure(authConfig);
      // console.log('[AuthService - initializeAuth] OAuthService configured.');

      // Set redirect URI to maintain tenant context (e.g., acme.localhost:4200/auth-callback)
      this.oauthService.redirectUri = window.location.origin + '/auth-callback';

      // console.log('[AuthService - initializeAuth] Subscribing to events...');
      this.oauthService.events
        .pipe(filter((e) => e.type === 'session_terminated' || e.type === 'session_error'))
        .subscribe((e) => {
          console.warn('[AuthService - Event] Session terminated or error:', e); // Keep warning
          this.isAuthenticatedSubject$.next(false);
          this._userProfile = null;
          this.clearIdTokenClaims();
        });

      this.oauthService.events
        .pipe(filter(e => e.type === 'token_received'))
        .subscribe(_ => {
          // console.log('[AuthService - Event] Token received - attempting to load user profile');
          this.loadUserProfile();
        });
      // console.log('[AuthService - initializeAuth] Event subscriptions done.');

      // console.log('[AuthService - initializeAuth] Loading discovery document and trying login...');
      const loginResult = await this.oauthService.loadDiscoveryDocumentAndTryLogin();
      // console.log('[AuthService - initializeAuth] Discovery document loaded and login attempt finished.');

      // Handle OAuth callback redirect faster
      if (isPlatformBrowser(this.platformId)) {
        const currentUrl = window.location.pathname;
        if (currentUrl === '/auth-callback') {
          // Process tokens immediately if we have them
          if (this.oauthService.hasValidAccessToken()) {
            let redirectUrl = '/home'; // default redirect

            // If there's a stored redirect URL, use it
            const storedRedirectUrl = sessionStorage.getItem('auth-redirect-url');
            if (storedRedirectUrl) {
              redirectUrl = storedRedirectUrl;
              sessionStorage.removeItem('auth-redirect-url');
            }

            // Navigate away from callback page immediately
            window.location.href = redirectUrl;
          }
        }
      }

      const loggedIn = this.oauthService.hasValidAccessToken();
      this.isAuthenticatedSubject$.next(loggedIn);
      // console.log('[AuthService - initializeAuth] Initial login status check:', loggedIn);

      if (loggedIn && !this._userProfile) {
        // console.log('[AuthService - initializeAuth] Attempting to load profile for existing session.');
        this.loadUserProfile();
      }

      if (loggedIn && this.oauthService.hasValidIdToken()) {
        // console.log('[AuthService - initializeAuth] Setting up silent refresh...');
        this.oauthService.setupAutomaticSilentRefresh();
        // console.log('[AuthService - initializeAuth] Silent refresh configured.');
      }

    } catch (error) {
      console.error('[AuthService - initializeAuth ERROR]:', error); // Keep error
      this.isAuthenticatedSubject$.next(false);
    } finally {
      this.isDoneLoadingSubject$.next(true);
      // console.log('[AuthService - initializeAuth END] Loading done.');

      if (isPlatformBrowser(this.platformId)) {
        if (window.location.search.includes('code=') || window.location.search.includes('state=')) {
          // console.log('[AuthService - initializeAuth - finally] OAuth callback params found in URL, cleaning up...');
          window.history.replaceState({}, document.title, window.location.pathname);
          // console.log('[AuthService - initializeAuth - finally] URL cleaned.');
        }
      }
    }
  }

  getUserName(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
      return 'Server User';
    }
    try {
      const claims = this.identityClaims || this.getIdTokenClaims();
      if (!claims) {
        return null;
      }
      return claims['name'] || claims['sub'] || 'User';
    } catch (e) {
      console.error("Error getting username:", e); // Keep error logs
      return null;
    }
  }

}
