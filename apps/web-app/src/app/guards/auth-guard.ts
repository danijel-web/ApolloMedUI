import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, switchMap, tap } from 'rxjs/operators';

import { AuthService } from '../auth.service';

@Injectable()
export class AuthGuard {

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
        if (this.authService.isLoggedIn()) {
            // User is logged in, allow access
            return true;
        } else {
            // User is not logged in, start the login process (redirect to IDP)
            console.log('AuthGuard: User not logged in, redirecting to IDP...');
            this.authService.login();
            // Prevent activation of the route for now (redirect is happening)
            return false;
        }
    }
}