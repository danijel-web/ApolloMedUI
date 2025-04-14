import { OAuthStorage } from 'angular-oauth2-oidc';
import { AuthService } from './auth.service'
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';


export function authAppInitializerFactory(authService: AuthService): () => Promise<void> {
    const platformId = inject(PLATFORM_ID);
    
    if (isPlatformBrowser(platformId)) {
        return () => Promise.resolve(); 
    }
    else {
        return () => Promise.resolve();
    }
}

export function storageFactory(): OAuthStorage {
    const platformId = inject(PLATFORM_ID);
    if (isPlatformBrowser(platformId)) {
      return localStorage;
    }
  
    return {
      getItem: () => null,
      removeItem: () => {},
      setItem: () => {}
    };
  }