export const environment = {
    production: false,
    apiBaseUrl: 'https://localhost:7070/api', // Added correct API base URL
    auth: {
      issuer: 'https://localhost:7088',
      redirectUri: 'http://localhost:2200/', // Correct redirect for admin portal
      clientId: 'apollo-med-admin-client',
      responseType: 'code',
      // Add the new custom identity scope
      scope: 'openid profile apollomed_identity apollomed-core-api',
      allowedUrls: ['https://localhost:7070/api'], // Updated allowedUrls to match apiBaseUrl
      // Consider adding sendAccessToken: true here if needed by angular-oauth2-oidc config
    }
  };