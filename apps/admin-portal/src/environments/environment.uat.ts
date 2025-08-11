export const environment = {
  production: true,
  apiBaseUrl: 'https://api.beta-apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['https://admin-uat.beta-apollomed.com'],
    appType: 'admin-portal' as const
  },
  auth: {
    issuer: 'https://idp.beta-apollomed.com',
    redirectUri: 'https://admin-uat.beta-apollomed.com/',
    clientId: 'apollo-med-admin-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://api.beta-apollomed.com/api']
    // Consider adding sendAccessToken: true here if needed by angular-oauth2-oidc config
  }
};
