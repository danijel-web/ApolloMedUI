# Environments

Both applications use Angular environment files under `apps/<app>/src/environments`.

## Files
- `environment.ts`: Base (shared defaults)
- `environment.development.ts`: Local development
- `environment.staging.ts`: Staging
- `environment.uat.ts`: UAT
- `environment.production.ts`: Production

Angular CLI replaces `environment.ts` during build/serve according to the selected configuration in `angular.json`.

## Common Settings
- `production`: Optimize behavior for production
- `apiBaseUrl`: Base URL for the ApolloMed API (e.g., `https://localhost:7071/api`)
- `multiTenant`: Multi‑tenancy behavior
  - `enabled`: true/false
  - `strategy`: `'subdomain' | 'path' | 'header'`
  - `hostDomains`: Domains considered “host” (no tenant). Tenant subdomains are resolved relative to these.
  - `appType`: `'web-app' | 'admin-portal'` (for context)
- `auth`: OIDC configuration (see Authentication docs)
  - `issuer`, `redirectUri`, `clientId`, `responseType`, `scope`, `allowedUrls`

## Selecting Configurations
- Serve (defaults to `development`): `ng serve <project> --configuration development`
- Build (defaults to `production`): `ng build <project> --configuration <name>`

Examples
- `ng build web-app --configuration staging`
- `ng serve admin-portal --configuration development`

