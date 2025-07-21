export const environment = {
    production: false,
    apiBaseUrl: '',
    multiTenant: {
      enabled: false,
      strategy: 'subdomain' as const,
      hostDomains: ['localhost:2200'],
      appType: 'admin-portal' as const
    },
    auth: {
      issuer: '',
      redirectUri: '',
      clientId: '',
      responseType: '',
      scope: '',
      allowedUrls: [''],
    }
  };
  