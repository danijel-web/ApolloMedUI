import { Injectable, signal, WritableSignal } from '@angular/core'; // Import signal
import { OAuthService, OAuthEvent } from 'angular-oauth2-oidc';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root' // Provide globally
})
export class PermissionService {

  // Use signals to store roles and permissions
  private _userRoles: WritableSignal<string[]> = signal([]);
  private _userPermissions: WritableSignal<string[]> = signal([]);

  // Public read-only signals
  public readonly userRoles = this._userRoles.asReadonly();
  public readonly userPermissions = this._userPermissions.asReadonly();
  // Signal to indicate if the first attempt to load claims is done
  private _initialLoadAttempted: WritableSignal<boolean> = signal(false);
  public readonly initialClaimsLoadAttempted = this._initialLoadAttempted.asReadonly();


  constructor(private oauthService: OAuthService) {
    // Don't load claims immediately. Wait for the library's events.
    // this.loadClaims(); // REMOVED

    // Subscribe to events indicating claims might be ready
    this.oauthService.events
      .pipe(
          // Filter for events that typically signify claims are available
          // 'token_received' happens after successful token exchange
          // 'user_profile_loaded' happens if loadUserProfile is used
          // 'session_terminated', 'session_error' could be used to clear claims
          filter((e: OAuthEvent) => e.type === 'token_received' || e.type === 'user_profile_loaded') // Add type to 'e' and use imported filter
          // Add others like 'discovery_document_loaded' if needed depending on setup
      )
      .subscribe((event: OAuthEvent) => { // Add type to event if needed for logging
          console.log(`OAuth event '${event.type}' received, attempting to load claims...`);
          console.log('OAuth event received, attempting to load claims...');
          this.loadClaims();
      });

      // Also attempt to load claims initially IF a valid token already exists
      // This handles scenarios like page refresh where the service initializes
      // after the auth library has already restored the session.
      if (this.oauthService.hasValidIdToken() || this.oauthService.hasValidAccessToken()) {
          console.log('Initial check: Valid token found, attempting to load claims...');
          this.loadClaims();
      }
  }

  private loadClaims(): void {
    const claims = this.oauthService.getIdentityClaims();

    console.log('claims', claims)
    if (claims) {
      let roles: string[] = [];
      let permissions: string[] = [];

      // Extract roles - handles both single string and array for 'role' claim
      const rolesClaim = claims['role']; // Adjust claim name if different
      if (Array.isArray(rolesClaim)) {
        roles = rolesClaim;
      } else if (typeof rolesClaim === 'string') {
        roles = [rolesClaim];
      }

      // Extract permissions - handles both single string and array for 'permission' claim
      const permissionsClaim = claims['permission']; // Adjust claim name if different
       if (Array.isArray(permissionsClaim)) {
        permissions = permissionsClaim;
      } else if (typeof permissionsClaim === 'string') {
        // Handle potential space-separated or comma-separated string if needed
        permissions = [permissionsClaim]; // Basic handling for single string
      }

      // Update signals
      this._userRoles.set(roles);
      this._userPermissions.set(permissions);

      console.log('Loaded Roles Signal:', this._userRoles());
      console.log('Loaded Permissions Signal:', this._userPermissions());
    } else {
       // Clear signals if no claims found
      this._userRoles.set([]);
      this._userPermissions.set([]);
      console.log('No identity claims found, clearing signals.');
    }
    // Mark initial load attempt as complete regardless of success
    if (!this._initialLoadAttempted()) {
        this._initialLoadAttempted.set(true);
        console.log('Initial claims load attempt finished.');
    }
  }

  /**
   * Checks if the currently authenticated user has a specific permission.
   * Remember to call loadClaims() appropriately if claims might change post-login.
   * @param requiredPermission The permission code string to check for (e.g., 'PatientRecord.Read').
   * @returns True if the user has the permission, false otherwise.
   */
  public hasPermission(requiredPermission: string): boolean {
    // Rely on claims being loaded by the event subscription or initial load
    // if (this.userPermissions.length === 0 && this.oauthService.hasValidAccessToken()) {
    //     this.loadClaims(); // REMOVED Fallback
    // }
    // Read from the signal
    return this._userPermissions().includes(requiredPermission);
  }

  /**
   * Checks if the currently authenticated user has a specific role.
   * Remember to call loadClaims() appropriately if claims might change post-login.
   * @param requiredRole The role name string to check for (e.g., 'Doctor').
   * @returns True if the user has the role, false otherwise.
   */
  public hasRole(requiredRole: string): boolean {
     // Rely on claims being loaded by the event subscription or initial load
    //  if (this.userRoles.length === 0 && this.oauthService.hasValidAccessToken()) {
    //     this.loadClaims(); // REMOVED Fallback
    // }
    // Read from the signal
    return this._userRoles().includes(requiredRole);
  }

  /**
   * Gets the list of permissions for the current user.
   * @returns An array of permission strings.
   */
  public getPermissions(): string[] {
     // Rely on claims being loaded by the event subscription or initial load
    //  if (this.userPermissions.length === 0 && this.oauthService.hasValidAccessToken()) {
    //     this.loadClaims(); // REMOVED Fallback
    // }
    // Read from the signal
    return [...this._userPermissions()]; // Return a copy
  }

   /**
   * Gets the list of roles for the current user.
   * @returns An array of role strings.
   */
  public getRoles(): string[] {
     // Rely on claims being loaded by the event subscription or initial load
    //  if (this.userRoles.length === 0 && this.oauthService.hasValidAccessToken()) {
    //     this.loadClaims(); // REMOVED Fallback
    // }
    // Read from the signal
    return [...this._userRoles()]; // Return a copy
  }

  // Optional: Add a method to explicitly reload claims if needed
  public reloadClaims(): void {
    this.loadClaims();
  }
}