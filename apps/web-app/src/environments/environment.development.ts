export const environment = {
    production: false,
    apiBaseUrl: 'https://localhost:7070/api', // Added correct API base URL
    auth: {
      issuer: 'https://localhost:7088',
      redirectUri: 'http://localhost:4200/',
      clientId: 'apollo-med-web-client',
      responseType: 'code',
      scope: 'openid profile apollomed-core-api', // Updated scope
      allowedUrls: ['https://localhost:7070/api'], // Updated allowedUrls to match apiBaseUrl
      // Consider adding sendAccessToken: true here if needed by angular-oauth2-oidc config
      apiBaseUrl: ''
    }
  };