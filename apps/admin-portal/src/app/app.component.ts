import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';
import { TenantService } from '@shared/services/tenant.service';
import { TenantInterceptor } from '@shared/interceptors/tenant.interceptor';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit{
  
  private authService: AuthService = inject(AuthService);
  private tenantService: TenantService = inject(TenantService);
  private tenantInterceptor: TenantInterceptor = inject(TenantInterceptor);
  private platformId = inject(PLATFORM_ID);
  private titleService: Title = inject(Title);

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('Apollo Med | Admin');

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


      // Hide the initial static loader from index.html
      const loaderElement = document.getElementById('app-initial-loader');
      if (loaderElement) {
        loaderElement.remove(); // Remove it completely once Angular is ready
      }
    }
  }
}
