import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withNoXsrfProtection } from '@angular/common/http'; // Import HTTP_INTERCEPTORS
import { AuthConfig, OAuthModuleConfig, OAuthStorage, provideOAuthClient } from 'angular-oauth2-oidc';
import { AuthService } from './services/auth/auth.service';
import { authConfig } from './services/auth/auth-config';
import { authModuleConfig } from './services/auth/auth-module-config';
import { storageFactory } from './services/auth/auth-app-initializer.factory';
import { HttpErrorInterceptor } from '@shared/interceptors/http-error.interceptor'; // Import the shared interceptor
import { TenantInterceptor, AUTH_CONFIG } from '@shared/interceptors/tenant.interceptor';
import { environment } from '../environments/environment';

import { importProvidersFrom } from '@angular/core';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideToastr } from 'ngx-toastr';

export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(
      withInterceptorsFromDi(), // This enables DI for interceptors provided below
      withNoXsrfProtection()
    ),
     importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
        }
      })
    ),
    provideOAuthClient(),
    provideToastr(),
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    { provide: OAuthModuleConfig, useValue: authModuleConfig },
    { provide: OAuthStorage, useFactory: storageFactory },

    // Register HTTP Interceptors
    { provide: AUTH_CONFIG, useValue: { issuer: environment.auth.issuer } },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TenantInterceptor, multi: true },
  ]
};
