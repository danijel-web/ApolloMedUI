export const environment = {
    production: true,
    apiBaseUrl: 'https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api', // Added correct API base URL
    multiTenant: {
      enabled: true,
      strategy: 'subdomain' as const,
      hostDomains: ['apollomed-uat-web-admin-eeb2fphzb2f9gfef.eastus2-01.azurewebsites.net'],
      appType: 'admin-portal' as const
    },
    auth: {
      issuer: 'https://apollomed-uat-idp-bwbsbtfphvcbe3as.eastus2-01.azurewebsites.net',
      redirectUri: 'https://apollomed-uat-web-admin-eeb2fphzb2f9gfef.eastus2-01.azurewebsites.net/', // Correct redirect for admin portal
      clientId: 'apollo-med-admin-client',
      responseType: 'code',
      scope: 'openid profile apollomed_identity apollomed-core-api',
      allowedUrls: ['https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api'], // Updated allowedUrls to match apiBaseUrl
      // Consider adding sendAccessToken: true here if needed by angular-oauth2-oidc config
    }
  };