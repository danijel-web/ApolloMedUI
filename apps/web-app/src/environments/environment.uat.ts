export const environment = {
  production: true,
  apiBaseUrl: 'https://api.beta-apollomed.com/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: [
      'uat.beta-apollomed.com',
      'admin-uat.beta-apollomed.com'
    ], // Both apps are host domains in UAT
    appType: 'web-app' as const
  },
  auth: {
    issuer: 'https://idp.beta-apollomed.com',
    redirectUri: 'https://uat.beta-apollomed.com/',
    clientId: 'apollo-med-web-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://api.beta-apollomed.com/api']
  }
};
