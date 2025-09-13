# Getting Started

This guide helps you set up and run the ApolloMed.UI workspace locally.

## Prerequisites
- Node.js 18.x (match CI) or 20.x LTS
- npm 9+ (bundled with Node)
- Angular CLI 19: `npm i -g @angular/cli@^19`
- Git

Optional (for HTTPS local services):
- Trusted local certificates for backend services (API, Identity)

## Install
- Clone the repo, then from the workspace root (`ApolloMed.UI`):
  - `npm install`

## Start Development Servers
- Web App (default 4200): `ng serve web-app`
- Admin Portal (default 2200): `ng serve admin-portal`

Notes
- Serve uses the `development` configuration by default.
- To specify a configuration: `ng serve <project> --configuration <name>`
  - Valid names: `development`, `staging`, `uat` (if defined for the project)

## Build
- Web App:
  - Production: `ng build web-app --configuration production`
  - Staging: `ng build web-app --configuration staging`
  - UAT: `ng build web-app --configuration uat`
- Admin Portal:
  - Production: `ng build admin-portal --configuration production`
  - Staging: `ng build admin-portal --configuration staging`
  - UAT: `ng build admin-portal --configuration uat`


## Backend Dependencies (Local Dev)
- API (example): `https://localhost:7071/api`
- Identity/OIDC server (example): `https://localhost:7088`

Ensure:
- CORS allows your local origins (`http://localhost:4200`, `http://localhost:2200`, and any subdomain forms below).
- Redirect URIs configured in the Identity server match the apps (see Authentication docs).

## Multi‑Tenant Local URLs
- Web App host (no tenant): `http://localhost:4200`
- Web App with tenant: `http://<tenant>.localhost:4200` (e.g., `http://acme.localhost:4200`)
- Admin host (no tenant): `http://host.localhost:2200`
- Admin with tenant: `http://<tenant>.host.localhost:2200` (e.g., `http://acme.host.localhost:2200`)

Modern browsers resolve `*.localhost` to `127.0.0.1`; no hosts file changes are typically required.

## Common Commands
- Run tests: `ng test web-app` or `ng test admin-portal`
- Watch build: `ng build --watch --configuration development`
- Update deps (minor/patch): `npm update`

If you hit port conflicts, change with `--port` (e.g., `ng serve admin-portal --port 2300`).

