import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const APP_STORAGE = new InjectionToken<StorageLike>('APP_STORAGE');

/** Key used by your auth flow to stash ID token claims */
export const ID_TOKEN_CLAIMS_KEY = 'id_token_claims_obj';

/** Minimal shape we need; extend if you rely on more claims */
export interface IdTokenClaims {
  sub: string;
  [k: string]: unknown;
}

/** SSR-safe storage factory */
export function appStorageFactory(): StorageLike {
  const platformId = inject(PLATFORM_ID);
  if (isPlatformBrowser(platformId)) return localStorage;

  const mem = new Map<string, string>();
  return {
    getItem: (k) => (mem.has(k) ? mem.get(k)! : null),
    setItem: (k, v) => { mem.set(k, v); },
    removeItem: (k) => { mem.delete(k); }
  };
}

/** Helper to read & parse the ID token claims safely */
export function getIdTokenClaims(storage: StorageLike): IdTokenClaims | null {
  const raw = storage.getItem(ID_TOKEN_CLAIMS_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as IdTokenClaims;
  } catch {
    return null;
  }
}
