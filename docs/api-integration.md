# API Integration

This workspace standardizes API calls using Angular `HttpClient`, environment-based base URLs, shared response models, and interceptors.

## Base URL
- Build URLs using `environment.apiBaseUrl`
- Example (Web App `PatientService`):
  - `private apiUrl = \`${environment.apiBaseUrl}/Patient\`;`

## Response Models
- Success: `ApiResponse<T>` with `success: true` and optional `data`
- Error: `ApiErrorResponse` with `success: false`, `statusCode`, `message`
- Definitions: `shared/models/api-response.model.ts`, `shared/models/api-error-response.model.ts`

## Interceptors
- `HttpErrorInterceptor`:
  - Catches `HttpErrorResponse`
  - Attempts to format from `ApiErrorResponse` if present
  - Displays via `NotificationService` (Material snack bar), then rethrows
- `TenantInterceptor`:
  - Adds `X-Tenant-Id` header for internal API requests
  - In development, also appends `tenant=<id>` query param
  - Excludes Identity endpoints by issuer origin

## Resource Server (Auth)
- `OAuthModuleConfig` uses `auth.allowedUrls` to determine where to attach access tokens
- Ensure each environment’s `allowedUrls` includes the API base URL

## Service Patterns
- Keep services feature-focused (e.g., `patient`, `appointment`, `practitioner`)
- Apply `map` to unwrap `ApiResponse.data` where applicable
- Favor typed DTOs and models from `shared/models`

## CORS and HTTPS (Local)
- API must allow CORS from app origins (including subdomain localhost forms)
- For HTTPS, trust local certificates to avoid blocked requests or mixed-content issues

