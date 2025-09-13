# Coding Standards

## TypeScript & Angular
- Prefer feature-first structure under `apps/<app>/src/app/features`.
- Use path aliases (`@shared/*`, `@web/*`, `@admin/*`) for imports.
- Keep components lean; move logic into services.
- Use functional guards where possible and keep route metadata declarative.
- Keep `strict`-mode issues in mind (workspace currently not fully strict). Avoid `any` when practical.

## HTTP and Errors
- Build API URLs from `environment.apiBaseUrl`.
- Rely on `HttpErrorInterceptor` for consistent error reporting; avoid duplicating error toasts.
- Return typed `Observable<T>`; prefer unwrapping `ApiResponse.data` at the service level.

## Auth
- Do not directly manipulate tokens; use `AuthService` APIs.
- Protect routes with appropriate guards (`authGuard`, `RoleGuard`, `permissionGuard`).

## Multi‑Tenancy
- Do not manually add tenant IDs to requests; the `TenantInterceptor` will handle it.
- If needed for dev, use `TenantService.setDevelopmentTenant()`.

## i18n
- Add user-facing strings to translations and use the `translate` pipe.
- Keep i18n keys scoped and organized by feature.

## Styling
- Prefer Tailwind utilities for layout and spacing.
- Use Angular Material components and themes for consistent look & feel.

## Git & PRs
- Keep PRs focused and small.
- Write clear commit messages (present tense imperative, short first line).
- Include screenshots/GIFs for UI changes where helpful.

