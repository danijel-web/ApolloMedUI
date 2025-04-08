import { AuthConfig } from 'angular-oauth2-oidc';

export const authConfig: AuthConfig = {
    issuer: 'https://localhost:7088', // IdentityServer URL
    redirectUri: 'http://localhost:4200/',
    clientId: 'angular-client',
    responseType: 'code',
    scope: 'openid profile api1',
    showDebugInformation: true,
    strictDiscoveryDocumentValidation: false,
    checkOrigin: false,
};