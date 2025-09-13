# Troubleshooting

## Ports already in use
- 4200 (web-app) or 2200 (admin) may be occupied. Use `--port` to change.

## CORS errors calling API
- Ensure API allows CORS from all required local origins, including subdomain forms (`*.localhost`).
- Verify `auth.allowedUrls` contains the API base URL so tokens are attached.

## OIDC login loops or callback errors
- Check redirect URIs in Identity server match the app origin + `/auth-callback`.
- For tenant subdomains, include wildcard entries (e.g., `http://*.localhost:4200/auth-callback`).
- In dev, clear application storage and retry.

## Tenant not detected
- Confirm the URL uses a tenant subdomain (e.g., `acme.localhost:4200` or `acme.host.localhost:2200`).
- Ensure environment `multiTenant.enabled` is `true` and `hostDomains` are correct.

## Mixed content or HTTPS issues
- For local HTTPS backends, trust the development certificates.
- Align `http`/`https` between frontend and backend to avoid blocked requests.

## Translation keys not found
- Ensure the key exists in the loaded locale JSON under `assets/i18n`.
- Verify `app.config.ts` loader path (`./assets/i18n/`).

## Angular CLI or Node version mismatches
- Use Node 18.x or a compatible 20.x LTS as per CI.
- Update Angular CLI to `^19` globally if needed.

