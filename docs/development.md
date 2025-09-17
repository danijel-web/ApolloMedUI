# Development Workflow

## Project Layout
- Feature code lives under `apps/<app>/src/app`.
- Shared, reusable code lives in `shared` and is consumed via `@shared/*` alias.
- Assets (including i18n JSON) live under `apps/<app>/src/assets`.

## Generating Code
- Components: `ng g c apps/web-app/src/app/features/example --skip-tests=false`
- Services: `ng g s apps/web-app/src/app/services/example`
- Modules (admin portal features commonly lazy-loaded): `ng g m apps/admin-portal/src/app/features/users --route users --module apps/admin-portal/src/app/app.routes.ts`

Prefer colocating components, services, and tests by feature.

## Routing
- Web App: edit `apps/web-app/src/app/app.routes.ts` to add routes or guards.
- Admin Portal: most large areas are lazy-loaded. Add a feature module and route, protecting with `permissionGuard` when appropriate.

Guards
- `authGuard` (functional) ensures the user is logged in (triggers OIDC login when not).
- `RoleGuard` ensures at least one role (claims-based).
- `permissionGuard` (shared) checks permission codes declared in `data.permissions`.

## HTTP and Interceptors
- Use Angular `HttpClient` in app-specific services.
- Build URLs from `environment.apiBaseUrl`.
- Interceptors registered globally in each app:
  - `HttpErrorInterceptor` -> standard error handling via `NotificationService` (Material snack bars)
  - `TenantInterceptor` -> injects `X-Tenant-Id` and (in dev) a `tenant` query param for easier inspection

## Initialization Order (Important)
- In each app’s `AppComponent`:
  - Initialize `TenantService` with `environment.multiTenant` BEFORE `AuthService.initializeAuth()`
  - Then initialize auth; this ensures tenant context is included in the OIDC flow

## Styling
- Tailwind utility classes are available across templates.
- Angular Material components are themed via each app’s `custom-theme.scss`.

## i18n
- Keys live under `apps/<app>/src/assets/i18n/*.json`.
- Loaders are wired in `app.config.ts` via `ngx-translate`.
- Use the `translate` pipe or `TranslateService`.

## Conventions
- Use path aliases from `tsconfig.base.json` (e.g., `@shared/...`).
- Keep services thin and co-located with features unless shared across apps (then move to `shared`).
- Keep route guards declarative via route `data` when possible.

