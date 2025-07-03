import { inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';
import { filter, switchMap, take } from 'rxjs/operators';

import { AuthService } from '../../services/auth/auth.service';
import { isPlatformBrowser } from '@angular/common';

export const authGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): Observable<boolean> => {
    const authService = inject(AuthService);
    const platformId = inject(PLATFORM_ID);

    if (!isPlatformBrowser(platformId)) {
        return of(false); 
    }

    return authService.isDoneLoading$.pipe(
        filter(isDone => isDone), 
        take(1), 
        switchMap(_ => {
            const isLoggedIn = authService.isLoggedIn();
            if (isLoggedIn) {
                return of(true); 
            } else {
                // Store the URL user was trying to access
                if (isPlatformBrowser(platformId)) {
                    sessionStorage.setItem('auth-redirect-url', state.url);
                }
                authService.login();
                return of(false); 
            }
        })
    );
};