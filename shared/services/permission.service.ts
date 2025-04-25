import { Injectable } from '@angular/core';
import { OAuthService } from 'angular-oauth2-oidc';

@Injectable({
  providedIn: 'root' // Provide globally
})
export class PermissionService {

  private userRoles: string[] = [];
  private userPermissions: string[] = [];

  constructor(private oauthService: OAuthService) {
    // Subscribe to events or load claims when the service initializes
    // This might need adjustment based on how angular-oauth2-oidc is configured
    this.loadClaims();

    // Consider subscribing to token received events to reload claims if needed
    // this.oauthService.events
    //   .pipe(filter(e => e.type === 'token_received' || e.type === 'user_profile_loaded'))
    //   .subscribe(_ => this.loadClaims());
  }

  private loadClaims(): void {
    const claims = this.oauthService.getIdentityClaims();

    console.log('claims', claims)
    if (claims) {
      // Extract roles - handles both single string and array for 'role' claim
      const rolesClaim = claims['role']; // Adjust claim name if different
      if (Array.isArray(rolesClaim)) {
        this.userRoles = rolesClaim;
      } else if (typeof rolesClaim === 'string') {
        this.userRoles = [rolesClaim];
      } else {
        this.userRoles = [];
      }

      // Extract permissions - handles both single string and array for 'permission' claim
      const permissionsClaim = claims['permission']; // Adjust claim name if different
       if (Array.isArray(permissionsClaim)) {
        this.userPermissions = permissionsClaim;
      } else if (typeof permissionsClaim === 'string') {
        // Handle potential space-separated or comma-separated string if needed
        this.userPermissions = [permissionsClaim]; // Basic handling for single string
      } else {
        this.userPermissions = [];
      }

      // console.log('Loaded Roles:', this.userRoles);
      // console.log('Loaded Permissions:', this.userPermissions);
    } else {
      this.userRoles = [];
      this.userPermissions = [];
      // console.log('No identity claims found.');
    }
  }

  /**
   * Checks if the currently authenticated user has a specific permission.
   * Remember to call loadClaims() appropriately if claims might change post-login.
   * @param requiredPermission The permission code string to check for (e.g., 'PatientRecord.Read').
   * @returns True if the user has the permission, false otherwise.
   */
  public hasPermission(requiredPermission: string): boolean {
    // Ensure claims are loaded if they weren't available initially
    if (this.userPermissions.length === 0 && this.oauthService.hasValidAccessToken()) {
        this.loadClaims();
    }
    return this.userPermissions.includes(requiredPermission);
  }

  /**
   * Checks if the currently authenticated user has a specific role.
   * Remember to call loadClaims() appropriately if claims might change post-login.
   * @param requiredRole The role name string to check for (e.g., 'Doctor').
   * @returns True if the user has the role, false otherwise.
   */
  public hasRole(requiredRole: string): boolean {
     // Ensure claims are loaded if they weren't available initially
     if (this.userRoles.length === 0 && this.oauthService.hasValidAccessToken()) {
        this.loadClaims();
    }
    return this.userRoles.includes(requiredRole);
  }

  /**
   * Gets the list of permissions for the current user.
   * @returns An array of permission strings.
   */
  public getPermissions(): string[] {
     // Ensure claims are loaded if they weren't available initially
     if (this.userPermissions.length === 0 && this.oauthService.hasValidAccessToken()) {
        this.loadClaims();
    }
    return [...this.userPermissions]; // Return a copy
  }

   /**
   * Gets the list of roles for the current user.
   * @returns An array of role strings.
   */
  public getRoles(): string[] {
     // Ensure claims are loaded if they weren't available initially
     if (this.userRoles.length === 0 && this.oauthService.hasValidAccessToken()) {
        this.loadClaims();
    }
    return [...this.userRoles]; // Return a copy
  }

  // Optional: Add a method to explicitly reload claims if needed
  public reloadClaims(): void {
    this.loadClaims();
  }
}