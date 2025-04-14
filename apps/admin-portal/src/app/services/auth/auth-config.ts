import { AuthConfig } from 'angular-oauth2-oidc';
import { environment } from '../../../environments/environment.development';

export const authConfig: AuthConfig = {
  issuer: environment.auth.issuer,
  redirectUri: environment.auth.redirectUri,
  clientId: environment.auth.clientId,
  responseType: environment.auth.responseType,
  scope: environment.auth.scope,
  showDebugInformation: !environment.production,
  strictDiscoveryDocumentValidation: false,
  checkOrigin: false,
};
