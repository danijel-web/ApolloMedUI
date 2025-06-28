export const environment = {
  production: false,
  apiBaseUrl: 'https://staging-api.apollomed.com/api',
  domains: {
    webApp: 'staging.apollomed.com',
    adminApp: 'staging-admin.apollomed.com',
    tenantSuffix: '.staging.apollomed.com',
    devWebApp: 'localhost:4200',
    devAdminApp: 'localhost:2200',
    devTenantSuffix: 'localhost'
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