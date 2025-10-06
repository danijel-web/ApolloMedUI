import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { AuthConfig, OAuthModuleConfig, OAuthStorage, provideOAuthClient } from 'angular-oauth2-oidc';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withNoXsrfProtection } from '@angular/common/http';
import { AuthService } from './services/auth/auth.service';
import { storageFactory } from './services/auth/auth-app-initializer.factory';
import { authConfig } from './services/auth/auth-config';
import { authModuleConfig } from './services/auth/auth-module-config';
import { HttpErrorInterceptor } from '@shared/interceptors/http-error.interceptor';
import { TenantInterceptor, AUTH_CONFIG } from '@shared/interceptors/tenant.interceptor';
import { environment } from '../environments/environment';

// 🌐 NGX-TRANSLATE
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { HttpClient } from '@angular/common/http';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideToastr } from 'ngx-toastr';
import { APP_STORAGE, appStorageFactory } from './services/auth/app-storage.token';

// 👇 Define the translate loader
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAnimations(),
    provideHttpClient(
      withInterceptorsFromDi(),
      withNoXsrfProtection()
    ),
    provideOAuthClient(),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true,
      closeButton: true,
      enableHtml: true,
      tapToDismiss: true,
      newestOnTop: true,
      easing: 'ease-in',
      easeTime: 300
    }),

    // 👇 OAuth + Auth
    AuthService,
    { provide: AuthConfig, useValue: authConfig },
    { provide: OAuthModuleConfig, useValue: authModuleConfig },
    { provide: APP_STORAGE, useFactory: appStorageFactory }, 
    { provide: OAuthStorage, useFactory: storageFactory }, 

    // 👇 HTTP Interceptors
    { provide: AUTH_CONFIG, useValue: { issuer: environment.auth.issuer } },
    { provide: HTTP_INTERCEPTORS, useClass: HttpErrorInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: TenantInterceptor, multi: true },

    // ✅ Add ngx-translate globally
    importProvidersFrom(
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: HttpLoaderFactory,
          deps: [HttpClient]
        }
      })
    )
  ]
};
