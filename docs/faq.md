# FAQ

## Which Node version should I use?
- Use Node 18.x to match CI, or a compatible 20.x LTS. Avoid older Node versions for Angular 19.

## How do I run both apps?
- In two terminals: `ng serve web-app` (4200) and `ng serve admin-portal` (2200).

## How do I test tenants locally?
- Use subdomains: `http://acme.localhost:4200` (web) and `http://acme.host.localhost:2200` (admin). No hosts file required.

## How do I protect a route by permission?
- Add `canActivate: [permissionGuard]` and set `data: { permissions: ['Permission.Code'] }` on the route.

## Where are API base URLs configured?
- In the app’s environment files under `apps/<app>/src/environments/*.ts`.

## Is SSR used in production?
- Not currently. CI/CD deploys the static `dist/<app>/browser` build to Azure Web Apps.

