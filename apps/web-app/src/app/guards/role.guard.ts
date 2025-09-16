import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth/auth.service';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.authService.isAuthenticated$.pipe(
      map(isAuthenticated => {
        // if (!isAuthenticated) {
        //   // Not authenticated - redirect to login
        //   return this.router.createUrlTree(['/']);
        // }

        // Get access token claims
        const identityClaims = this.authService.identityClaims;
        // if (!identityClaims) {
        //   return this.router.createUrlTree(['/no-access']);
        // }

        // Parse the access token to get role claims
        const accessToken = this.authService.accessToken;
        // if (!accessToken) {
        //   return this.router.createUrlTree(['/no-access']);
        // }

        try {
          // Decode JWT token
          const tokenPayload = JSON.parse(atob(accessToken.split('.')[1]));
          
          // Check for role claims
          const roles = tokenPayload.role || tokenPayload.roles || [];
          const roleArray = Array.isArray(roles) ? roles : [roles];
          
          // Filter out empty role claims
          const validRoles = roleArray.filter(role => role && role.trim() !== '');
          
          // if (validRoles.length === 0) {
          //   // User has no roles - redirect to no access page
          //   console.warn('User has no roles assigned');
          //   return this.router.createUrlTree(['/no-access']);
          // }
          
          // User has at least one role
          return true;
          
        } catch (error) {
          console.error('Error parsing access token:', error);
          return this.router.createUrlTree(['/no-access']);
        }
      })
    );
  }
}