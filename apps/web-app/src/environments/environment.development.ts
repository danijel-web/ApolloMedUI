export const environment = {
  production: false,
  apiBaseUrl: 'https://localhost:7071/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['localhost:4200', 'localhost:2200'], // Both apps are host domains in dev
    appType: 'web-app' as const
  },
  auth: {
    issuer: 'https://localhost:7088',
    redirectUri: 'http://localhost:4200/auth-callback',
    clientId: 'apollo-med-web-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://localhost:7071/api']
  }
};