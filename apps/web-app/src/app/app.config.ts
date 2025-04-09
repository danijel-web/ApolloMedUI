import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { AuthConfig, OAuthModuleConfig, OAuthService, OAuthStorage, provideOAuthClient, SystemDateTimeProvider, UrlHelperService } from 'angular-oauth2-oidc';
import { provideHttpClient, withFetch, withInterceptorsFromDi, withNoXsrfProtection } from '@angular/common/http';
import { AuthService } from './services/auth/auth.service';
import { authAppInitializerFactory, storageFactory } from './services/auth/auth-app-initializer.factory';
import { authConfig } from './services/auth/auth-config';
import { authModuleConfig } from './services/auth/auth-module-config';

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
