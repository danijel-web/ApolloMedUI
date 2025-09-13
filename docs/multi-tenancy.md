# Multi‑Tenancy

Multi‑tenant context is derived from the request host using a subdomain strategy and flowed to the API via headers.

## How It Works
- `TenantService` resolves tenant from the current host on the client:
  - Reads `environment.multiTenant` settings: `enabled`, `strategy`, `hostDomains`, `appType`.
  - For `strategy: 'subdomain'`, it extracts the tenant from `<tenant>.<hostDomain>`.
  - Host requests (no tenant context) are recognized from `hostDomains`.
- `TenantInterceptor` adds `X-Tenant-Id` to API requests and, in development, appends a `tenant` query parameter.

## Initialization Order
- In `AppComponent`, call `tenantService.initialize(environment.multiTenant)` BEFORE initializing auth.
  - This ensures OIDC login carries the tenant hint consistently.

## Local Development URLs
- Web App host (no tenant): `http://localhost:4200`
- Web App tenant: `http://<tenant>.localhost:4200` (e.g., `http://acme.localhost:4200`)
- Admin host (no tenant): `http://host.localhost:2200`
- Admin tenant: `http://<tenant>.host.localhost:2200` (e.g., `http://acme.host.localhost:2200`)

No hosts file is typically needed: `*.localhost` resolves to `127.0.0.1`.

## API Considerations
- The backend must accept tenant context via `X-Tenant-Id`.
- In development, a `tenant` query string may be present for easier diagnostics.
- Identity endpoints are excluded from tenant interception by origin matching.

