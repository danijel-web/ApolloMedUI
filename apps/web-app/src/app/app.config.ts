import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { AuthConfig, OAuthModuleConfig, OAuthStorage, provideOAuthClient } from 'angular-oauth2-oidc';
import { HTTP_INTERCEPTORS, provideHttpClient, withFetch, withInterceptorsFromDi, withNoXsrfProtection } from '@angular/common/http'; // Import HTTP_INTERCEPTORS
import { AuthService } from './services/auth/auth.service';
import { storageFactory } from './services/auth/auth-app-initializer.factory';
import { authConfig } from './services/auth/auth-config';
import { authModuleConfig } from './services/auth/auth-module-config';
import { HttpErrorInterceptor } from '@shared/interceptors/http-error.interceptor'; // Import the interceptor

export const appConfig: ApplicationConfig = {

  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(
      withInterceptorsFromDi(), // This enables DI for interceptors provided below
      withNoXsrfProtection()
    ),
    provideOAuthClient(),
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    { provide: OAuthModuleConfig, useValue: authModuleConfig },
    { provide: OAuthStorage, useFactory: storageFactory },

    // Register the HttpErrorInterceptor
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
  ]

};