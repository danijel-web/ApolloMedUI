export const environment = {
  production: true,
  apiBaseUrl: 'https://api.apollomed.com/api',
  domains: {
    webApp: 'www.apollomed.com',
    adminApp: 'www.admin-apollomed.com',
    tenantSuffix: '.apollomed.com',
    devWebApp: 'localhost:4200',
    devAdminApp: 'localhost:2200',
    devTenantSuffix: 'localhost'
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