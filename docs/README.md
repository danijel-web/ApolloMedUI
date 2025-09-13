# ApolloMed.UI Developer Handbook

This single-file handbook covers everything needed to set up, understand, develop, test, and deploy the ApolloMed UI workspace.

Contents
- Overview and Architecture
- Getting Started
- Environments
- Authentication (OIDC)
- Multi‑Tenancy
- Development Workflow
- Styling (Tailwind + Material)
- Internationalization (i18n)
- API Integration
- Testing
- CI/CD (Azure Pipelines)
- Coding Standards
- Troubleshooting
- FAQ

---

## Overview and Architecture

Workspace
- Angular 19 workspace with two applications and a shared library:
  - `apps/web-app`: Patient/practitioner‑facing application
  - `apps/admin-portal`: Administration portal
  - `shared`: Reusable interceptors, services, models, directives, guards

Key Libraries
- Angular Material (theming per app via `custom-theme.scss`)
- Tailwind CSS (PostCSS plugin; utilities in templates)
- `angular-oauth2-oidc` (OIDC Authorization Code + PKCE)
- `@ngx-translate/core` (runtime i18n from JSON files)
- `angular-calendar`, `date-fns`, `ngx-toastr`

SSR vs Static Hosting
- Apps include SSR entry points (`main.server.ts`, `server.ts`), but CI/CD deploys static `dist/<app>/browser` builds to Azure Web Apps.
- Local development uses client-only dev servers (`ng serve`).

Path Aliases (`tsconfig.base.json`)
- `@shared/*` → `shared/*`
- `@web/*` → selected web-app subpaths
- `@admin/*` → selected admin-portal subpaths

---

## Getting Started

Prerequisites
- Node.js 18.x (matches CI) or 20.x LTS
- npm 9+ (bundled with Node)
- Angular CLI 19: `npm i -g @angular/cli@^19`
- Git

Install
- From the repo root: `npm install`

Start Development Servers
- Web App (default 4200): `ng serve web-app`
- Admin Portal (default 2200): `ng serve admin-portal`
- Use `--port` to override (e.g., `ng serve admin-portal --port 2300`).

Build
- Web App: `ng build web-app --configuration <development|staging|uat|production>`
- Admin Portal: `ng build admin-portal --configuration <development|staging|uat|production>`
- Static artifacts (for hosting) are in `dist/<project>/browser`.

Backend Dependencies (Local)
- API example: `https://localhost:7071/api`
- Identity/OIDC: `https://localhost:7088`
- Ensure CORS allows your local origins and subdomain forms (see Authentication and Multi‑Tenancy).

Multi‑Tenant Local URLs
- Web host (no tenant): `http://localhost:4200`
- Web tenant: `http://<tenant>.localhost:4200` (e.g., `http://acme.localhost:4200`)
- Admin host (no tenant): `http://host.localhost:2200`
- Admin tenant: `http://<tenant>.host.localhost:2200` (e.g., `http://acme.host.localhost:2200`)
- Modern browsers resolve `*.localhost` to `127.0.0.1`; no hosts file changes usually required.

---

## Environments

Files per app: `apps/<app>/src/environments/`
- `environment.ts`: Base defaults
- `environment.development.ts`: Local dev
- `environment.staging.ts`: Staging
- `environment.uat.ts`: UAT
- `environment.production.ts`: Production

Common Settings
- `production`: boolean
- `apiBaseUrl`: base URL for API (e.g., `https://localhost:7071/api`)
- `multiTenant`:
  - `enabled`: true/false
  - `strategy`: `'subdomain' | 'path' | 'header'` (repo uses `subdomain`)
  - `hostDomains`: domains treated as “host” (no tenant)
  - `appType`: `'web-app' | 'admin-portal'`
- `auth`:
  - `issuer`, `redirectUri`, `clientId`, `responseType`, `scope`, `allowedUrls`

Selecting Configurations
- Serve (defaults to `development`): `ng serve <project> --configuration development`
- Build (defaults to `production`): `ng build <project> --configuration <name>`

---

## Authentication (OIDC)

Library and Flow
- `angular-oauth2-oidc` with Authorization Code + PKCE.

Configuration
- Per environment in `environment*.ts`:
  - `auth.issuer`, `auth.redirectUri`, `auth.clientId`, `auth.responseType`, `auth.scope`, `auth.allowedUrls`
- Providers in `app.config.ts`:
  - `AuthConfig` (from `auth-config.ts` reading env)
  - `OAuthModuleConfig` (from `auth-module-config.ts` with `allowedUrls`, `sendAccessToken: true`)
  - `OAuthStorage` via `storageFactory`

Initialization
- In `AppComponent`: call `tenantService.initialize(environment.multiTenant)` FIRST, then `await authService.initializeAuth()`.
- `AuthService.initializeAuth()` configures OAuthService, subscribes to events, loads discovery, tries login, sets redirect to `window.location.origin + '/auth-callback'`.

Guards
- `authGuard`: waits for init; if not logged in, stores intended URL and calls `authService.login()`.
- `RoleGuard`: enforces presence of role(s) via claims.
- `permissionGuard` (shared): checks route `data.permissions`.

Local Identity Server Setup
- Redirect URIs:
  - Web: `http://localhost:4200/auth-callback`, `http://*.localhost:4200/auth-callback`
  - Admin: `http://host.localhost:2200/auth-callback`, `http://*.host.localhost:2200/auth-callback`
- Allowed CORS origins: corresponding origins and wildcard subdomain forms
- Client IDs: `apollo-med-web-client` and `apollo-med-admin-client` (match environment files)

Usage
- Login: `authService.login()` (adds tenant hint when available)
- Logout: `authService.logout()`
- Access token: `authService.accessToken`
- Identity claims: `authService.identityClaims`
- Observables: `isAuthenticated$`, `isDoneLoading$`

---

## Multi‑Tenancy

How It Works
- `TenantService` resolves tenant from the host based on `multiTenant` config (subdomain strategy).
- Host requests (no tenant context) recognized via `hostDomains`.
- `TenantInterceptor` adds `X-Tenant-Id` header for internal API requests; in dev it also appends `tenant=<id>` query string.
- Identity endpoints are excluded from tenant interception by origin matching.

Initialization Order
- Always initialize `TenantService` before `AuthService` in `AppComponent`.

Local URLs
- Web (tenant): `http://<tenant>.localhost:4200`
- Admin (tenant): `http://<tenant>.host.localhost:2200`

Backend Expectations
- API should accept `X-Tenant-Id` header and optionally a `tenant` query parameter in dev.

---

## Development Workflow

Project Layout
- Feature code under `apps/<app>/src/app`.
- Shared code under `shared` (use `@shared/*`).
- Assets (including i18n) under `apps/<app>/src/assets`.

Generate Code
- Components: `ng g c apps/web-app/src/app/features/<feature>/<name> --skip-tests=false`
- Services: `ng g s apps/<app>/src/app/services/<name>`
- Admin lazy feature: `ng g m apps/admin-portal/src/app/features/<name> --route <path> --module apps/admin-portal/src/app/app.routes.ts`

Routing and Guards
- Web routes: `apps/web-app/src/app/app.routes.ts`
- Admin routes: mostly lazy-loaded features; protect with `permissionGuard` as needed.
- Use `authGuard`, `RoleGuard`, and `permissionGuard` where appropriate.

HTTP and Interceptors
- Build URLs from `environment.apiBaseUrl`.
- Registered globally per app: `HttpErrorInterceptor`, `TenantInterceptor`.
- Prefer unwrapping `ApiResponse.data` in services.

Styling and i18n
- Tailwind utilities in templates; Material themed via `custom-theme.scss`.
- `ngx-translate` configured in `app.config.ts`; translation files under `assets/i18n`.

Conventions
- Use path aliases, keep services thin, leverage route metadata (`data`) for permissions.

---

## Styling (Tailwind + Material)

Tailwind
- Config: `tailwind.config.js` (scans `apps/**` and `shared/**`)
- PostCSS: `.postcssrc.json` with `@tailwindcss/postcss`
- Use utility classes in templates

Angular Material
- Theming per app:
  - Web: `apps/web-app/src/custom-theme.scss`
  - Admin: `apps/admin-portal/src/custom-theme.scss`
- Global styles per app: `apps/<app>/src/styles.css`

Toastr
- Provided via `provideToastr()`.
- Prefer `NotificationService` for consistency.

---

## Internationalization (i18n)

Setup
- Translation files: `apps/<app>/src/assets/i18n/*.json` (e.g., `en.json`, `fi.json`).
- Loader: `TranslateHttpLoader` configured in `app.config.ts` with base `./assets/i18n/`.

Usage
- Template: `{{ 'KEY' | translate }}`
- Service: use `TranslateService` (`use`, `instant`).
- Shared `LanguageService` initializes language (e.g., from cookie).

Adding Keys
- Add/update keys in locale JSONs; keep keys grouped by feature.

---

## API Integration

Base URL
- Use `environment.apiBaseUrl`; e.g. `private apiUrl = \`${environment.apiBaseUrl}/Patient\``.

Response Models
- Success: `ApiResponse<T>` (`success: true`, `data` optional)
- Error: `ApiErrorResponse` (`success: false`, `statusCode`, `message`)

Interceptors
- `HttpErrorInterceptor`: formats and displays errors via `NotificationService`, then rethrows.
- `TenantInterceptor`: adds `X-Tenant-Id`; dev adds `tenant` query; excludes Identity endpoints.

Resource Server (Auth)
- `OAuthModuleConfig.resourceServer.allowedUrls` must include the API origin to attach tokens.

Service Patterns
- Keep services feature-focused; unwrap `ApiResponse.data` using RxJS `map`.
- Use typed DTOs from `shared/models`.

CORS/HTTPS (Local)
- API must allow CORS from app origins, including wildcard subdomains on localhost.
- Trust local certs for HTTPS to avoid mixed-content or blocked requests.

---

## Testing

Commands
- Web: `ng test web-app`
- Admin: `ng test admin-portal`

Notes
- Builder: `@angular-devkit/build-angular:karma` configured per app’s `test` target.
- Consider enabling coverage via Karma setup.

Tips
- Focus on services/guards where logic resides; keep tests near code with `*.spec.ts`.

---

## CI/CD (Azure Pipelines)

Main → UAT
- File: `.azure-pipelines/azure-pipelines-ui-main.yml`
- Trigger: `main`
- Node: `18.x`
- Builds both apps with `--configuration=uat`, archives `dist/<app>/browser` to ZIPs, publishes `frontend-drop-uat`, and deploys to Azure Web Apps.

Release/* → Staging → Production
- File: `.azure-pipelines/azure-pipelines-ui-release.yml`
- Trigger: `release/*`
- Builds both Staging and Production artifacts and publishes `frontend-drop-release`
- Deploys to Staging, then Production with separate stages

Variables/Secrets
- Uses environment variable groups and Azure service connections (`ARM-UAT-Connection` or `$(AzureServiceConnection)`).

---

## Coding Standards

TypeScript & Angular
- Feature-first structure under `apps/<app>/src/app/features`.
- Use aliases (`@shared/*`, `@web/*`, `@admin/*`).
- Keep components lean; move logic to services.
- Prefer functional guards; use route `data` for permissions.
- Avoid `any` where practical; consider stricter TS over time.

HTTP & Errors
- Build from `environment.apiBaseUrl`.
- Let `HttpErrorInterceptor` handle errors; avoid duplicate toasts.
- Return typed `Observable<T>`; unwrap `ApiResponse.data` in services.

Auth & Tenancy
- Don’t manipulate tokens directly; use `AuthService`.
- Don’t manually attach tenant; `TenantInterceptor` handles it.
- Use `TenantService.setDevelopmentTenant()` for dev-only overrides if needed.

i18n & Styling
- Translate user-facing strings; keep keys organized.
- Prefer Tailwind utilities and Material components/themes.

Git & PRs
- Keep PRs focused; clear commit messages; include screenshots for UI when helpful.

---

## Troubleshooting

Ports in use
- Use `--port` to change (e.g., admin on 2300).

CORS errors
- Ensure API allows CORS from app origins, including wildcard localhost subdomains.
- Verify `auth.allowedUrls` includes the API URL so tokens attach.

OIDC login loops / callback errors
- Check redirect URIs and origins in Identity server.
- Include wildcard subdomains for localhost.
- Clear storage and retry in dev.

Tenant not detected
- Use tenant subdomain URLs; verify `multiTenant.enabled` and `hostDomains`.

HTTPS or mixed content
- Trust local certs; align protocols between frontend and backend.

Translation keys missing
- Ensure keys exist in `assets/i18n` and loader path is `./assets/i18n/`.

Node/CLI mismatches
- Use Node 18.x or compatible 20.x; CLI `^19`.

---

## FAQ

Which Node version?
- Node 18.x (CI) or 20.x LTS.

Run both apps?
- `ng serve web-app` (4200) and `ng serve admin-portal` (2200) in separate terminals.

Test tenants locally?
- Web: `http://acme.localhost:4200`; Admin: `http://acme.host.localhost:2200`.

Protect a route by permission?
- Add `canActivate: [permissionGuard]` and `data: { permissions: ['Permission.Code'] }`.

Where are API URLs?
- In each app’s `environments/*.ts` (`apiBaseUrl`).

Is SSR used?
- Not currently in CI/CD; static browser builds are deployed.
