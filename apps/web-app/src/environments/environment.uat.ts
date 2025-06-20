export const environment = {
    production: true,
    apiBaseUrl: 'https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api', // Added correct API base URL
    auth: {
      issuer: 'https://apollomed-uat-idp-bwbsbtfphvcbe3as.eastus2-01.azurewebsites.net',
      redirectUri: 'https://apollomed-uat-webapp-gvb5g4h2ebfzbeet.eastus2-01.azurewebsites.net/',
      clientId: 'apollo-med-web-client',
      responseType: 'code',
      scope: 'openid profile apollomed_identity apollomed-core-api',
      allowedUrls: ['https://apollomed-uat-web-api-gve8gmcqcwewc4em.eastus2-01.azurewebsites.net/api']
    }
  };