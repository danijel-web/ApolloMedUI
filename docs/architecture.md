# Architecture

## Workspace
- Angular 19 workspace with two applications and a shared library:
  - `apps/web-app`: Patient/practitioner‑facing application
  - `apps/admin-portal`: Administration portal
  - `shared`: Reusable interceptors, services, models, directives, guards

## Key Libraries
- Angular Material (theming in `custom-theme.scss` per app)
- Tailwind CSS (configured via `tailwind.config.js` and PostCSS)
- angular-oauth2-oidc (OIDC Authorization Code + PKCE)
- ngx-translate (runtime i18n from JSON files under `assets/i18n`)
- angular-calendar, date-fns, ngx-toastr

## SSR vs Static Hosting
- The apps include SSR entry points (`main.server.ts`, `server.ts`), but current CI/CD pipelines archive and deploy the static `dist/<app>/browser` output to Azure Web Apps.
- Dev servers run client-side (`ng serve`).

## Config and Routing
- `angular.json` defines build/serve/test targets and environment file replacements (`development`, `staging`, `uat`, `production`).
- Each app defines routes in `app.routes.ts`. Admin uses lazy-loaded feature modules for larger areas.
- Guards enforce authentication and permissions.

## Shared Layer
- Interceptors: `TenantInterceptor` (adds `X-Tenant-Id` header and dev query param), `HttpErrorInterceptor` (standardized error handling with `NotificationService`).
- Services: `TenantService` (multi‑tenancy resolution), `LanguageService`, `PermissionService`, `NotificationService`, etc.
- Models: `ApiResponse`, `ApiErrorResponse`, domain models for appointments, etc.

## Path Aliases
Defined in `tsconfig.base.json`:
- `@shared/*` → `shared/*`
- `@web/*` → selected web-app subpaths
- `@admin/*` → selected admin-portal subpaths

Using aliases keeps imports short and consistent across apps.

