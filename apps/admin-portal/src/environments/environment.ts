export const environment = {
    production: false,
    apiBaseUrl: 'https://localhost:7070/api', // Add default/dev value here
    auth: {
      issuer: 'https://localhost:7088',
      redirectUri: 'http://localhost:2200/',
      clientId: 'apollo-med-admin-client',
      responseType: 'code',
      scope: 'openid profile api1',
      allowedUrls: ['https://localhost:7088/api'],
    }
  };
  