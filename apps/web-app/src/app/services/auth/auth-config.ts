import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '@web/environments/environment'; // Use relative path

export const authConfig: AuthConfig = {
  issuer: environment.auth.issuer,
  redirectUri: environment.auth.redirectUri,
  clientId: environment.auth.clientId,
  responseType: environment.auth.responseType,
  scope: environment.auth.scope,
  showDebugInformation: !environment.production,
  strictDiscoveryDocumentValidation: false,
  checkOrigin: false,
  postLogoutRedirectUri: window.location.origin + '/'
};
