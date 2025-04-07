import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { DateTimeProvider, OAuthLogger, OAuthService, SystemDateTimeProvider, UrlHelperService } from 'angular-oauth2-oidc';
import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { CustomOAuthLogger } from './services/custom-oauth-logger';

export const appConfig: ApplicationConfig = {
    
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes), 
    provideClientHydration(withEventReplay()),
    OAuthService,
    provideHttpClient(withInterceptorsFromDi()),
    UrlHelperService,
    { provide: OAuthLogger, useClass: CustomOAuthLogger },
    { provide: DateTimeProvider, useClass: SystemDateTimeProvider },
  ]

};
