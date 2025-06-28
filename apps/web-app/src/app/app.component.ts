import { Component, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from './services/auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from '@shared/services/language.service';
import { TenantService } from '@shared/services/tenant.service';
import { TenantInterceptor } from '@shared/interceptors/tenant.interceptor';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit {

  private languageService = inject(LanguageService);
  private authService: AuthService = inject(AuthService);
  private tenantService: TenantService = inject(TenantService);
  private tenantInterceptor: TenantInterceptor = inject(TenantInterceptor);
  private titleService: Title = inject(Title);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  async ngOnInit(): Promise<void> {

    this.titleService.setTitle('Apollo Med | Client');

    if (isPlatformBrowser(this.platformId)) {
      
      // Initialize tenant service with environment configuration BEFORE auth
      this.tenantService.initialize(environment.multiTenant);
      
      // Initialize tenant interceptor with API configuration
      this.tenantInterceptor.initialize({
        baseUrl: environment.apiBaseUrl,
        alternativeUrls: environment.auth.allowedUrls
      });

      // Initialize auth after tenant context is established
      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }
  }
}