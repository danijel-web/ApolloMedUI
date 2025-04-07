import { Injectable } from '@angular/core';
import { OAuthLogger } from 'angular-oauth2-oidc';

@Injectable()
export class CustomOAuthLogger implements OAuthLogger {
  debug(message?: any, ...optionalParams: any[]): void {
    console.debug('[OAuthLogger]', message, ...optionalParams);
  }
  info(message?: any, ...optionalParams: any[]): void {
    console.info('[OAuthLogger]', message, ...optionalParams);
  }
  log(message?: any, ...optionalParams: any[]): void {
    console.log('[OAuthLogger]', message, ...optionalParams);
  }
  warn(message?: any, ...optionalParams: any[]): void {
    console.warn('[OAuthLogger]', message, ...optionalParams);
  }
  error(message?: any, ...optionalParams: any[]): void {
    console.error('[OAuthLogger]', message, ...optionalParams);
  }
}