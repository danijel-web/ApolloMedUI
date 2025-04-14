import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withInterceptorsFromDi, withNoXsrfProtection } from '@angular/common/http';
import { AuthConfig, OAuthModuleConfig, OAuthStorage, provideOAuthClient } from 'angular-oauth2-oidc';
import { AuthService } from './services/auth/auth.service';
import { authConfig } from './services/auth/auth-config';
import { authModuleConfig } from './services/auth/auth-module-config';
import { storageFactory } from './services/auth/auth-app-initializer.factory';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(
      withInterceptorsFromDi(),
      withNoXsrfProtection()
    ),
    provideOAuthClient(),
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    { provide: OAuthModuleConfig, useValue: authModuleConfig },
    { provide: OAuthStorage, useFactory: storageFactory },
  ]
};
