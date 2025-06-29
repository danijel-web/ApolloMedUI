// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  apiBaseUrl: '', // Added default value for base environment
  multiTenant: {
    enabled: false,
    strategy: 'subdomain' as const,
    hostDomains: ['localhost:4200'],
    appType: 'web-app' as const
  },
  auth: {
    // Default/placeholder values for base environment - will be replaced by specific env files
    issuer: '',
    redirectUri: '',
    clientId: '',
    responseType: 'code',
    scope: '',
    allowedUrls: []
  }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.