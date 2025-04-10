import { OAuthStorage } from 'angular-oauth2-oidc';
import { AuthService } from './auth.service'
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';


export function authAppInitializerFactory(authService: AuthService): () => Promise<void> {
    // console.log('[authAppInitializerFactory] Factory function CALLED.'); 
    const platformId = inject(PLATFORM_ID);
    
    // Initialization is now handled in AppComponent.ngOnInit
    // This factory is not currently used due to APP_INITIALIZER issues.
    if (isPlatformBrowser(platformId)) {
        // console.log('[authAppInitializerFactory] Platform is BROWSER. Returning NO-OP function.');
        // Return a function that does nothing, as init is elsewhere
        return () => Promise.resolve(); 
    }
    else {
        // console.log('[authAppInitializerFactory] Platform is SERVER. Skipping initialization.');
        return () => Promise.resolve();
    }
}

export function storageFactory(): OAuthStorage {
    const platformId = inject(PLATFORM_ID);
    if (isPlatformBrowser(platformId)) {
      return localStorage;
    }
  
    // Fallback or dummy storage for server-side rendering
    return {
      getItem: () => null,
      removeItem: () => {},
      setItem: () => {}
    };
  }