export const environment = {
    production: false,
    apiBaseUrl: 'https://localhost:7071/api', // Added correct API base URL
    auth: {
      issuer: 'https://localhost:7088',
      redirectUri: 'http://localhost:4200/',
      clientId: 'apollo-med-web-client',
      responseType: 'code',
      scope: 'openid profile apollomed_identity apollomed-core-api',
      allowedUrls: ['https://localhost:7071/api'] 
    }
  };