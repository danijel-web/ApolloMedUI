import { Component, computed, effect, inject, signal } from '@angular/core'; // Added effect, signal
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // Added CommonModule
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { OAuthService } from 'angular-oauth2-oidc'; // Added OAuthService
import { PermissionService } from '@shared/services/permission.service'; // Added PermissionService
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'; // Added for loader
import { MainService } from '../../services/main/main.service';
import { SidenavComponent } from '../sidenav/sidenav.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule, // Add CommonModule for *ngIf
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    MatProgressSpinnerModule, // Add spinner module
    SidenavComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent {
  isSidenavExpanded = false; // Default state is collapsed



 
  private oauthService = inject(OAuthService);
  private permissionService = inject(PermissionService);

  // Signal to control the global loading state
  isAppLoading = signal<boolean>(true);

  constructor(private mainService: MainService) {
    // Effect to watch authentication and permission loading status
    effect(() => {
      const hasToken = this.oauthService.hasValidAccessToken(); // Or check ID token
      // Read the permissions signal directly to make this effect reactive to it
      const permissions = this.permissionService.userPermissions();
      // Also check if the initial load attempt finished, primarily for the unauthenticated case
      const claimsLoadAttempted = this.permissionService.initialClaimsLoadAttempted();

      console.log(`MainLayout Effect: hasToken=${hasToken}, claimsLoadAttempted=${claimsLoadAttempted}, permissionsCount=${permissions.length}`); // Debug log

      let shouldStopLoading = false;

      if (!hasToken && claimsLoadAttempted) {
         // If not authenticated AND the initial check is done, stop loading.
         // Checking claimsLoadAttempted prevents stopping too early before auth status is confirmed.
        shouldStopLoading = true;
      } else if (hasToken && permissions.length >= 0 && claimsLoadAttempted) {
        // If authenticated AND the permissions signal has been set (length >= 0 means the load attempt finished)
        // AND the load attempt flag is true, stop loading.
        // This ensures we wait until the PermissionService has processed the claims.
        shouldStopLoading = true;
      }

      // Update the loading signal state
      this.isAppLoading.set(!shouldStopLoading);
      console.log(`MainLayout: Setting isAppLoading to ${!shouldStopLoading}`);

      // No need for setTimeout here as we are directly reacting to the permission signal state
    });
  }
  ngOnInit(): void {
    // Subscribe to the sidenav state observable
    this.mainService.isSidenavExpanded$.subscribe((state) => {
      this.isSidenavExpanded = state;
    });
  }

  toggleSidenav(): void {
    this.mainService.toggleSidenav(); // Use the service to toggle the state
  }
}