export const environment = {
  production: false,
  apiBaseUrl: 'https://staging-api.apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['staging-admin.apollomed.com', 'staging-auth.apollomed.com'],
    appType: 'admin-portal' as const
  },
  auth: {
    issuer: 'https://staging-auth.apollomed.com',
    redirectUri: 'https://staging-admin.apollomed.com/',
    clientId: 'apollo-med-admin-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://staging-api.apollomed.com/api']
  }
};