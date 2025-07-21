export const environment = {
  production: false,
  apiBaseUrl: 'https://staging-api.apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['staging.apollomed.com', 'staging-admin.apollomed.com']
  },
  auth: {
    issuer: 'https://staging-auth.apollomed.com',
    redirectUri: 'https://staging.apollomed.com/',
    clientId: 'apollo-med-web-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://staging-api.apollomed.com/api']
  }
};
  

