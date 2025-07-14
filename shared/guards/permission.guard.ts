import { Injectable, inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { Observable, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators'; // Import operators if needed later
import { PermissionService } from '../services/permission.service';
import { OAuthService } from 'angular-oauth2-oidc'; // Needed to check authentication status

/**
 * Functional route guard to check if the user has the required permissions.
 * Reads required permissions from the route's `data` property.
 *
 * Usage in routing configuration:
 * {
 *   path: 'some-feature',
 *   component: SomeFeatureComponent,
 *   canActivate: [permissionGuard],
 *   data: { permissions: ['Feature.Action1', 'Feature.Action2'] } // Required permissions
 * },
 * {
 *   path: 'another-feature',
 *   component: AnotherFeatureComponent,
 *   canActivate: [permissionGuard],
 *   data: { requireAllPermissions: true, permissions: ['Feature.Action3'] } // Require all listed
 * }
 */
export const permissionGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree => {

  const permissionService = inject(PermissionService);
  const oauthService = inject(OAuthService);
  const router = inject(Router);

  const requiredPermissions = route.data?.['permissions'] as string[] | undefined;
  const requireAll = route.data?.['requireAllPermissions'] as boolean | undefined ?? false; // Default to requiring at least one

  // 1. Check if user is authenticated at all
  if (!oauthService.hasValidAccessToken()) {
    // Optional: Redirect to login or handle as needed
    // console.warn('PermissionGuard: User not authenticated.');
    // return router.parseUrl('/login'); // Example redirect
    return false; // Or simply deny access
  }

  // 2. Check if any permissions are required for this route
  if (!requiredPermissions || requiredPermissions.length === 0) {
    // console.log('PermissionGuard: No permissions required for this route.');
    return true; // No specific permissions needed, allow access
  }

  // 3. Check user's permissions
  let hasRequiredPermission = false;
  if (requireAll) {
    // User must have ALL required permissions
    hasRequiredPermission = requiredPermissions.every(perm => permissionService.hasPermission(perm));
  } else {
    // User must have AT LEAST ONE of the required permissions
    hasRequiredPermission = requiredPermissions.some(perm => permissionService.hasPermission(perm));
  }

  if (hasRequiredPermission) {
    // console.log('PermissionGuard: Access granted.');
    return true;
  } else {
    // console.warn('PermissionGuard: Access denied. Missing permissions:', requiredPermissions);
    // Redirect to insufficient permissions page with the first required permission
    const firstPermission = requiredPermissions[0] || '';
    return router.createUrlTree(['/insufficient-permissions'], {
      queryParams: { permission: firstPermission }
    });
  }
};

// --- Optional Class-based Guard (Alternative) ---
/*
@Injectable({
  providedIn: 'root'
})
export class PermissionGuard implements CanActivate {

  constructor(
    private permissionService: PermissionService,
    private oauthService: OAuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const requiredPermissions = route.data?.['permissions'] as string[] | undefined;
    const requireAll = route.data?.['requireAllPermissions'] as boolean | undefined ?? false;

    if (!this.oauthService.hasValidAccessToken()) {
      // return this.router.parseUrl('/login');
      return false;
    }

    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    let hasRequiredPermission = false;
    if (requireAll) {
      hasRequiredPermission = requiredPermissions.every(perm => this.permissionService.hasPermission(perm));
    } else {
      hasRequiredPermission = requiredPermissions.some(perm => this.permissionService.hasPermission(perm));
    }

    if (hasRequiredPermission) {
      return true;
    } else {
      // return this.router.parseUrl('/unauthorized');
      return false;
    }
  }
}
*/