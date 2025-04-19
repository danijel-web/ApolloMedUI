import { OAuthModuleConfig } from 'angular-oauth2-oidc';
import { environment } from '@web/environments/environment'; // Use relative path

export const authModuleConfig: OAuthModuleConfig = {
  resourceServer: {
    allowedUrls: environment.auth.allowedUrls,
    sendAccessToken: true,
  }
};
