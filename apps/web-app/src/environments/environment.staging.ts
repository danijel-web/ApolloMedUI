export const environment = {
    production: false,
    auth: {
      issuer: 'https://localhost:7088',
      redirectUri: 'http://localhost:4200/',
      clientId: 'apollo-med-web-client',
      responseType: 'code',
      scope: 'openid profile api1',
      allowedUrls: ['https://localhost:7088/api'],
    }
  };
  

