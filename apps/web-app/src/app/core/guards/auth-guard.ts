import { inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, switchMap, take } from 'rxjs/operators';

import { AuthService } from '../../services/auth/auth.service';
import { isPlatformBrowser } from '@angular/common';

// Implementing as a functional guard for modern Angular
export const authGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): Observable<boolean> => {
    const authService = inject(AuthService);
    const platformId = inject(PLATFORM_ID);

    // Only run the core logic in the browser
    if (!isPlatformBrowser(platformId)) {
        // console.log('AuthGuard [Server]: Preventing activation server-side.');
        return of(false); 
    }

    // console.log('AuthGuard [Browser]: Running, waiting for auth init...');

    return authService.isDoneLoading$.pipe(
        filter(isDone => isDone), 
        take(1), 
        switchMap(_ => {
            const isLoggedIn = authService.isLoggedIn();
            // console.log(`AuthGuard [Browser]: Auth init done. isLoggedIn: ${isLoggedIn}`);
            if (isLoggedIn) {
                // console.log('AuthGuard [Browser]: User is logged in. Allowing activation.');
                return of(true); 
            } else {
                // console.log('AuthGuard [Browser]: User not logged in after init, redirecting to IDP...');
                // Store the intended URL for redirect after authentication
                sessionStorage.setItem('auth-redirect-url', state.url);
                authService.login();
                return of(false); 
            }
        })
    );
};

/* 
// --- Previous Class-based Guard (keep for reference or remove) ---
import { Injectable } from '@angular/core'; // Need Injectable for class-based

@Injectable()
export class AuthGuard {

    private platformId = inject(PLATFORM_ID);

    constructor(
        private authService: AuthService,
    ) {
    }

    canActivate(
        route: ActivatedRouteSnapshot,
        state: RouterStateSnapshot,
    ): Observable<boolean> 
        | Promise<boolean>
        | boolean {
        
        // Only perform authentication checks and redirects in the browser
        if (isPlatformBrowser(this.platformId)) {
           console.log("AuthGuard [Browser - OLD]: Running...");
           if (this.authService.isLoggedIn()) {
                console.log("AuthGuard [Browser - OLD]: Logged in, returning true.");
                return true;
            } else {
                console.log("AuthGuard [Browser - OLD]: Not logged in, calling login() and returning false.");
                this.authService.login();
                return false;
            }
        } else {
            console.log('AuthGuard [Server]: Preventing activation server-side.');
            return false; 
        }
    }
}
*/