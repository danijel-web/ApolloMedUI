export const environment = {
  production: true,
  apiBaseUrl: 'https://api.apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['apollomed.com', 'www.apollomed.com', 'admin.apollomed.com']
  },
  auth: {
    issuer: 'https://auth.apollomed.com',
    redirectUri: 'https://www.apollomed.com/',
    clientId: 'apollo-med-web-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://api.apollomed.com/api']
  }
};