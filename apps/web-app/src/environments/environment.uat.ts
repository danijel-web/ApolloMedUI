export const environment = {
  production: true,
  apiBaseUrl: 'https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api',
  multiTenant: {
    enabled: true,
    strategy: 'subdomain' as const,
    hostDomains: ['apollomed-uat-webapp-gvb5g4h2ebfzbeet.eastus2-01.azurewebsites.net', 'apollomed-uat-web-admin-eeb2fphzb2f9gfef.eastus2-01.azurewebsites.net'], // Both apps are host domains in dev
    appType: 'web-app' as const
  },
  auth: {
    issuer: 'https://apollomed-uat-idp-bwbsbtfphvcbe3as.eastus2-01.azurewebsites.net',
    redirectUri: 'https://apollomed-uat-webapp-gvb5g4h2ebfzbeet.eastus2-01.azurewebsites.net/',
    clientId: 'apollo-med-web-client',
    responseType: 'code',
    scope: 'openid profile apollomed_identity apollomed-core-api',
    allowedUrls: ['https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api']
  }
};