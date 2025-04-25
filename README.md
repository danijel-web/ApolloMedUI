# ApolloMed Frontend Workspace

An Angular 19 workspace containing frontend applications for the ApolloMed healthcare management system.

## Overview

This workspace manages the following applications and shared code:

-   **web-app**: The main patient and practitioner facing web application.
-   **admin-portal**: An administrative portal application.
-   **shared**: Contains shared services, interceptors, models, etc., used by multiple applications.

## Prerequisites

-   [Node.js](https://nodejs.org/) (includes npm) - Check `.nvmrc` or `package.json` engines for specific version recommendations.
-   [Angular CLI](https://angular.io/cli) (Install globally: `npm install -g @angular/cli`)
-   [Git](https://git-scm.com/)

## Project Structure

```text
ApolloMed.UI/
├── apps/
│   ├── web-app/              # Main Web Application source
│   │   └── src/
│   │       ├── app/
│   │       ├── assets/
│   │       └── environments/
│   └── admin-portal/           # Admin Portal Application source
│       └── src/
│           ├── app/
│           ├── assets/
│           └── environments/
├── shared/                     # Shared code (services, interceptors, models)
│   ├── interceptors/
│   ├── models/
│   └── services/
├── angular.json                # Angular Workspace Configuration
├── package.json                # Root Dependencies & Scripts
├── tsconfig.base.json          # Base TypeScript Configuration (with path aliases)
└── README.md                   # This file
```

## Setup

1.  **Clone the repository.**
2.  Navigate to the root `ApolloMed.UI` directory in your terminal.
3.  Install dependencies:
    ```bash
    npm install
    ```

## Running the Applications

Run these commands from the root `ApolloMed.UI` directory:

*   **Web App (Development Server):**
    ```bash
    ng serve web-app
    ```
    (Usually runs on `http://localhost:4200/`)

*   **Admin Portal (Development Server):**
    ```bash
    ng serve admin-portal --port 2200 # Or another desired port
    ```
    (Runs on `http://localhost:2200/` if using the command above)

*   **Build Web App (Production):**
    ```bash
    ng build web-app --configuration production
    ```

*   **Build Admin Portal (Production):**
    ```bash
    ng build admin-portal --configuration production
    ```

## Configuration

### TypeScript Path Aliases (`tsconfig.base.json`)

Common path aliases are configured in `tsconfig.base.json` to simplify imports:

-   `@shared/*`: Maps to `shared/*`
-   `@web/environments/*`: Maps to `apps/web-app/src/environments/*`
-   *(Add other relevant aliases if created, e.g., for admin environments)*

### Environment Configuration (`apps/<app-name>/src/environments/`)

Each application (`web-app`, `admin-portal`) has environment-specific configuration files (e.g., `environment.ts`, `environment.development.ts`, `environment.prod.ts`). Key properties include:

-   `production`: `boolean` (Indicates if the build is for production)
-   `apiBaseUrl`: `string` (The base URL for the backend `ApolloMed.Api`, e.g., `https://localhost:7070/api`)
-   `auth`: `object` (Configuration for `angular-oauth2-oidc`)
    -   `issuer`: `string` (URL of the `ApolloMed.IdentityServer`, e.g., `https://localhost:7088`)
    -   `redirectUri`: `string` (Where the IDP redirects back after login)
    -   `clientId`: `string` (`apollo-med-web-client` or `apollo-med-admin-client`)
    -   `responseType`: `string` (Usually `'code'`)
    -   `scope`: `string` (OAuth scopes, e.g., `'openid profile apollomed-core-api'`)
    -   `allowedUrls`: `string[]` (Array of URLs where the auth interceptor should attach tokens, typically includes `apiBaseUrl`)

## Authentication

Authentication is handled using the [angular-oauth2-oidc](https://github.com/manfredsteyer/angular-oauth2-oidc) library, configured to communicate with `ApolloMed.IdentityServer` using the OpenID Connect (OIDC) Authorization Code Flow with PKCE.

Configuration is managed via the `auth` object in the environment files and the providers set up in `app.config.ts` for each application.

## Authorization Helpers

This workspace includes shared utilities to facilitate Role-Based Access Control (RBAC) based on claims received from `ApolloMed.IdentityServer`.

*   **`shared/services/permission.service.ts`**:
    *   Injects `angular-oauth2-oidc`'s `OAuthService`.
    *   Retrieves `role` and `permission` claims from the identity token (`getIdentityClaims()`).
    *   Provides helper methods `hasPermission(permissionCode: string): boolean` and `hasRole(roleName: string): boolean` for checking user capabilities.
*   **`shared/guards/permission.guard.ts`**:
    *   An Angular functional route guard (`CanActivateFn`).
    *   Uses `PermissionService` to check if the user has the required permissions defined in the route's `data` property (e.g., `data: { permissions: ['Some.Permission'] }`).
    *   Prevents access to routes if permissions are missing.
*   **`shared/directives/has-permission.directive.ts`**:
    *   A standalone structural directive (`*appHasPermission`).
    *   Uses `PermissionService` to conditionally render template elements based on required permissions.
    *   Supports checking for single permissions, multiple permissions (OR logic by default), or requiring all permissions (AND logic via `[appHasPermissionOp]="'AND'"`).

These helpers rely on the backend correctly issuing `role` and `permission` claims in the user's token.
## Error Handling

A global HTTP error interceptor (`shared/interceptors/http-error.interceptor.ts`) is registered for both applications. It catches HTTP errors from API calls and uses the shared `NotificationService` (`shared/services/notification.service.ts`) to display/log them (currently logs to the console).