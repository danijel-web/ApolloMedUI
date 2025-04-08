import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';
import { authConfig } from './auth-config';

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

  constructor() {
    console.log('AuthService constructed');
    if (!isPlatformBrowser(this.platformId)) {
      this.isDoneLoadingSubject$.next(true);
      this.isAuthenticatedSubject$.next(false);
    }
  }

  login() {
    if (isPlatformBrowser(this.platformId)) {
       this.oauthService.initCodeFlow();
    } else {
      console.warn('Login attempt on non-browser platform ignored.');
    }
  }

  logout() {
    // Attempt to revoke tokens and then redirect to IDP for logout
    if (isPlatformBrowser(this.platformId)) {
        console.log('[AuthService] Attempting token revocation and logout redirect...');
        // If your IDP supports revocation, this is more thorough.
        // It should also handle the redirect to end_session_endpoint if discovered.
        this.oauthService.revokeTokenAndLogout(); 

        // It's often good practice to clear local state regardless, 
        // in case the redirect fails or isn't configured.
        this.isAuthenticatedSubject$.next(false);
        this._userProfile = null; 
    } else {
      console.warn('Logout attempt on non-browser platform ignored.');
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
    console.log('[AuthService - initializeAuth START] Running in browser');
    this.isDoneLoadingSubject$.next(false);

    try {
        console.log('[AuthService - initializeAuth] Configuring OAuthService...');
        this.oauthService.configure(authConfig);
        console.log('[AuthService - initializeAuth] OAuthService configured.');

        console.log('[AuthService - initializeAuth] Setting redirect URI...');
        this.oauthService.redirectUri = window.location.origin + '/';
        console.log('[AuthService - initializeAuth] Redirect URI set to:', this.oauthService.redirectUri);

        console.log('[AuthService - initializeAuth] Subscribing to events...');
        this.oauthService.events
          .pipe(filter((e) => e.type === 'session_terminated' || e.type === 'session_error'))
          .subscribe((e) => {
            console.warn('[AuthService - Event] Session terminated or error:', e);
            this.isAuthenticatedSubject$.next(false);
            this._userProfile = null;
          });

        this.oauthService.events
          .pipe(filter(e => e.type === 'token_received'))
          .subscribe(_ => {
            console.log('[AuthService - Event] Token received - attempting to load user profile');
            this.loadUserProfile();
          });
        console.log('[AuthService - initializeAuth] Event subscriptions done.');

        console.log('[AuthService - initializeAuth] Loading discovery document and trying login...');
        await this.oauthService.loadDiscoveryDocumentAndTryLogin();
        console.log('[AuthService - initializeAuth] Discovery document loaded and login attempt finished.');

        const loggedIn = this.oauthService.hasValidAccessToken();
        this.isAuthenticatedSubject$.next(loggedIn);
        console.log('[AuthService - initializeAuth] Initial login status check:', loggedIn);

        if (loggedIn && !this._userProfile) {
          console.log('[AuthService - initializeAuth] Attempting to load profile for existing session.');
          this.loadUserProfile();
        }

        if (loggedIn && this.oauthService.hasValidIdToken()) {
          console.log('[AuthService - initializeAuth] Setting up silent refresh...');
          this.oauthService.setupAutomaticSilentRefresh();
          console.log('[AuthService - initializeAuth] Silent refresh configured.');
        }

    } catch (error) {
        console.error('[AuthService - initializeAuth ERROR]:', error);
        this.isAuthenticatedSubject$.next(false);
    } finally {
        this.isDoneLoadingSubject$.next(true);
        console.log('[AuthService - initializeAuth END] Loading done.');

        // *** Manual URL Cleanup ADDED to finally block ***
        // Ensure we're in the browser before accessing window/history
        if (isPlatformBrowser(this.platformId)) { 
            if (window.location.search.includes('code=') || window.location.search.includes('state=')) {
                console.log('[AuthService - initializeAuth - finally] OAuth callback params found in URL, cleaning up...');
                window.history.replaceState({}, document.title, window.location.pathname);
                console.log('[AuthService - initializeAuth - finally] URL cleaned.');
            }
        }
        // *** End Manual URL Cleanup ***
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
