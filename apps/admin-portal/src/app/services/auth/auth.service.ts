import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { authConfig } from './auth-config';
import { TenantService } from '@shared/services/tenant.service';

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

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      this.isDoneLoadingSubject$.next(true);
      this.isAuthenticatedSubject$.next(false);
    }
  }

  login() {
    if (isPlatformBrowser(this.platformId)) {
      // Pass tenant context as additional parameter
      const tenantId = this.tenantService.getTenantId();
      const additionalParams: any = {};
      
      if (tenantId) {
        // Add tenant hint to OAuth flow
        additionalParams['tenant'] = tenantId;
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
        console.error("Error getting identity claims:", e);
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
    }).catch(err => {
        console.error('Error loading user profile:', err);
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
       console.error("Error checking login status:", e);
       return false;
     }
  }

  public async initializeAuth(): Promise<void> {
    this.isDoneLoadingSubject$.next(false); 

    try {
        this.oauthService.configure(authConfig);
        // Set redirect URI to maintain tenant context (e.g., acme.localhost:2200/auth-callback)
        this.oauthService.redirectUri = window.location.origin + '/auth-callback';
        this.oauthService.events
          .pipe(filter((e) => e.type === 'session_terminated' || e.type === 'session_error'))
          .subscribe((e) => {
            console.warn('[AuthService - Event] Session terminated or error:', e); // Keep warning
            this.isAuthenticatedSubject$.next(false);
            this._userProfile = null;
          });

        this.oauthService.events
          .pipe(filter(e => e.type === 'token_received'))
          .subscribe(_ => {
            this.loadUserProfile();
          });
        await this.oauthService.loadDiscoveryDocumentAndTryLogin();
        const loggedIn = this.oauthService.hasValidAccessToken();
        
        if (loggedIn && !this._userProfile) {
          this.loadUserProfile();
        }

        if (loggedIn && this.oauthService.hasValidIdToken()) {
          this.oauthService.setupAutomaticSilentRefresh();
        }

    } catch (error) {
      console.error('[AuthService - initializeAuth ERROR]:', error); // Keep error
       this.isAuthenticatedSubject$.next(false);
    } finally {
        this.isDoneLoadingSubject$.next(true);
        if (isPlatformBrowser(this.platformId)) { 
            if (window.location.search.includes('code=') || window.location.search.includes('state=')) {
                window.history.replaceState({}, document.title, window.location.pathname);
                
            }
        }
    }
  }

  getUserName(): string | null {
    if (!isPlatformBrowser(this.platformId)) {
       return 'Server User';
    }
    try {
       const claims = this.identityClaims;
       if (!claims) {
         return null;
       }
       return claims['name'] || claims['sub'] || 'User';
    } catch(e) {
        console.error("Error getting username:", e);
        return null;
    }
  }

}
