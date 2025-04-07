import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { OAuthService, AuthConfig } from 'angular-oauth2-oidc';
import { isPlatformBrowser } from '@angular/common';
import { filter } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _userProfile: any;
  private isAuthenticatedSubject$ = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject$.asObservable();

  private isDoneLoadingSubject$ = new BehaviorSubject<boolean>(false);
  public isDoneLoading$ = this.isDoneLoadingSubject$.asObservable();

  private oauthService: OAuthService = inject(OAuthService,)


  private readonly redirectUri = isPlatformBrowser(inject(PLATFORM_ID))
    ? window.location.origin
    : 'http://localhost:4200';

  private readonly authConfig: AuthConfig = {
    issuer: 'https://localhost:44390', // IdentityServer URL
    redirectUri: 'http://localhost:4200/',
    clientId: 'angular-client',
    responseType: 'code',
    scope: 'openid profile api1',
    showDebugInformation: true,
    strictDiscoveryDocumentValidation: false
  };

  constructor() {
    this.oauthService.configure(this.authConfig);
    this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      if (this.oauthService.hasValidAccessToken()) {
        this.loadUserProfile();
      }
    });

    this.oauthService.events
      .pipe(filter(e => e.type === 'token_received'))
      .subscribe(() => this.loadUserProfile());
  }

  login() {
    this.oauthService.initCodeFlow();
  }

  logout() {
    this.oauthService.logOut();
  }

  get accessToken(): string {
    return this.oauthService.getAccessToken();
  }

  get identityClaims(): any {
    return this.oauthService.getIdentityClaims();
  }

  get userProfile(): any {
    return this._userProfile;
  }

  private loadUserProfile() {
    this.oauthService.loadUserProfile().then(profile => {
      this._userProfile = profile;
    });
  }

  isLoggedIn(): boolean {
    return this.oauthService.hasValidAccessToken();
  }

  public async initializeAuth(): Promise<void> {
    // Configure the service
    this.oauthService.configure(this.authConfig);

    // Subscribe to events for session management
    this.oauthService.events
      .pipe(filter((e) => e.type === 'session_terminated' || e.type === 'session_error'))
      .subscribe((e) => {
         console.warn('Session terminated or error:', e);
         // Optional: Navigate to a logged out page or show a message
         this.logout(); // Perform local logout without redirecting to IDP again
      });

     this.oauthService.events
       .pipe(filter(e => e.type === 'token_received'))
       .subscribe(_ => {
         console.log('Token received - attempting to load user profile');
         this.oauthService.loadUserProfile(); // Load profile after tokens are received
       });


    // Load discovery document and try to login (handles callback from IDP)
    // This also validates tokens if present from a previous session
    await this.oauthService.loadDiscoveryDocumentAndTryLogin();

    // Optional: Setup silent refresh if supported by IDP and configured
    if (this.oauthService.hasValidIdToken() && this.oauthService.hasValidAccessToken()) {
       this.oauthService.setupAutomaticSilentRefresh();
       console.log('Silent refresh configured.');
    }
  }

  getUserName(): string | null {
    const claims = this.oauthService.getIdentityClaims();
    if (!claims) {
      return null;
    }
    // Adjust the claim key 'name' based on your IDP's configuration
    return claims['name'] || claims['sub'] || 'User';
  }

}
