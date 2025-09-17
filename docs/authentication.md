# Authentication (OIDC)

The apps use `angular-oauth2-oidc` with Authorization Code Flow + PKCE to authenticate against the ApolloMed Identity server.

## Configuration
- Per‑environment settings in `apps/<app>/src/environments/environment*.ts`:
  - `auth.issuer`: Identity server base URL
  - `auth.redirectUri`: Redirect back to the app (e.g., `http://localhost:4200/auth-callback`)
  - `auth.clientId`, `auth.responseType`, `auth.scope`
  - `auth.allowedUrls`: API origins that should receive access tokens (resource server config)
- Providers in each app’s `app.config.ts`:
  - `AuthConfig` from `auth-config.ts` (reads env)
  - `OAuthModuleConfig` from `auth-module-config.ts` (allowedUrls + sendAccessToken)
  - `OAuthStorage` factory (storage selection)

## Initialization
- `AppComponent` calls `tenantService.initialize(environment.multiTenant)` first, then `authService.initializeAuth()`.
- `AuthService.initializeAuth()` configures the OAuthService, subscribes to events, loads discovery document, tries login, and sets `redirectUri` to `window.location.origin + '/auth-callback'` to preserve tenant context.

## Guards
- `authGuard` (functional): waits for auth initialization, checks login, triggers `authService.login()` if needed.
- `RoleGuard`: enforces presence of roles/claims (see app code).
- `permissionGuard` (shared): enforces permissions declared on routes via `data.permissions`.

## Usage
- Start login: `authService.login()` (adds tenant hint when available)
- Logout: `authService.logout()`
- Access token: `authService.accessToken`
- Identity claims: `authService.identityClaims`
- Auth state observables: `isAuthenticated$`, `isDoneLoading$`

## Identity Server Setup (Local)
- Add redirect URIs:
  - Web: `http://localhost:4200/auth-callback` and `http://*.localhost:4200/auth-callback`
  - Admin: `http://host.localhost:2200/auth-callback` and `http://*.host.localhost:2200/auth-callback`
- Add allowed CORS origins: the corresponding origins (`http://localhost:4200`, `http://*.localhost:4200`, `http://host.localhost:2200`, `http://*.host.localhost:2200`)
- Ensure client IDs match `clientId` in environment files (`apollo-med-web-client`, `apollo-med-admin-client`).

