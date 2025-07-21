export const environment = {
  production: true,
  apiBaseUrl: 'https://api.apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['www.admin-apollomed.com', 'auth.apollomed.com'],
    appType: 'admin-portal' as const
  },
  auth: {
    issuer: 'https://auth.apollomed.com',
    redirectUri: 'https://www.admin-apollomed.com/',
    clientId: 'apollo-med-admin-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://api.apollomed.com/api']
  }
};