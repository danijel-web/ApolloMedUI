import { OAuthStorage } from 'angular-oauth2-oidc';
import { AuthService } from './auth.service'
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';


export function authAppInitializerFactory(authService: AuthService): () => Promise<void> {
    console.log('[authAppInitializerFactory] Factory function CALLED.'); 
    const platformId = inject(PLATFORM_ID);
    
    // Run initializeAuth ONLY in the browser. The AuthService will handle 
    // the logic for login, callback handling, etc.
    if (isPlatformBrowser(platformId)) {
        console.log('[authAppInitializerFactory] Platform is BROWSER. Returning initializeAuth function.');
        // Return the function reference to be executed by Angular
        return () => authService.initializeAuth(); 
    }
    else {
        console.log('[authAppInitializerFactory] Platform is SERVER. Skipping initialization.');
        // Return a function that resolves immediately for SSR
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