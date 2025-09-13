# Styling

## Tailwind CSS (v4)
- Config: `tailwind.config.js`
  - `content` scans `./apps/**/*.{html,ts}` and `./shared/**/*.{html,ts}`.
  - `theme.extend` adds fonts and design-token backed utilities (for example `colors.color-content-76` maps to `var(--color-content_76)`).
- PostCSS: `.postcssrc.json` uses `@tailwindcss/postcss`.
- App imports differ slightly:
  - Web App: `apps/web-app/src/styles.css` uses `@import "tailwindcss";` (all layers).
  - Admin Portal: `apps/admin-portal/src/styles.css` imports `tailwindcss/preflight` and `tailwindcss/utilities` separately to align order with Material styles.
- Usage: prefer Tailwind utilities in templates for layout, spacing, and typography. Keep component styles minimal; avoid deep selectors except for 3rd‑party overrides.

## Angular Material Theming (MDC, v19)
- Per‑app theme files set CSS variables via the new theming API:
  - Web App: `apps/web-app/src/custom-theme.scss`
    - Primary: `mat.$blue-palette`, Tertiary: `mat.$cyan-palette`, `theme-type: light`, `typography: Roboto`, `density: 0`.
  - Admin Portal: `apps/admin-portal/src/custom-theme.scss`
    - Primary: `mat.$azure-palette`, Tertiary: `mat.$blue-palette`, `theme-type: light`, `typography: Roboto`, `density: 0`.
- Apply point: the theme mixin is applied on `html`, exposing Material 3 CSS custom properties (e.g., `--mat-sys-primary`, `--mat-sys-on-background`). Prefer these variables when hand‑writing styles next to Material components.
- Typography & icons: both apps load Roboto and Material Icons in `index.html`. Admin `<body>` includes `mat-typography`.

## Design Tokens (Web App)
- File: `apps/web-app/src/tokens.css` defines CSS variables for colors, radii, spacing, sizes, etc., including responsive adjustments via media queries.
- Load order: in `angular.json` the Web App includes `tokens.css` before the theme and global styles to make variables available everywhere (also includes `angular-calendar` and `ngx-toastr` CSS).
- Using tokens:
  - In CSS: `color: var(--color-content_76);` or `border-radius: var(--rounded_10);`.
  - In Tailwind: where mapped in `tailwind.config.js`, use utility classes (e.g., `text-color-content-76`). Add more mappings under `theme.extend` as needed.

## Global Styles & Order
- Web App (`angular.json → styles`): `tokens.css` → `angular-calendar.css` → `custom-theme.scss` → `styles.css` → `ngx-toastr/toastr.css`.
- Admin Portal (`angular.json → styles`): `custom-theme.scss` → `styles.css`.
- Keep app‑specific overrides in `apps/<app>/src/styles.css`. Example patterns in use:
  - Material variable usage: `background-color: var(--mat-sys-primary-fixed-dim);`.
  - Scoped overrides for 3rd‑party components via `::ng-deep` only where necessary (e.g., snack bar backgrounds).

## Notifications
- `ngx-toastr` is provided globally via `provideToastr()` in both apps; Web App also includes its CSS in the global styles list.
- Preferred UX: use `NotificationService` (`@shared/services/notification.service`) which wraps Angular Material `MatSnackBar` with standard styling (`snackbar-success`, `snackbar-error`, `snackbar-info`). Reserve direct `ToastrService` usage for legacy cases.

## Conventions & Tips
- Use Tailwind for layout/spacing; use Angular Material for interactive components.
- Favor CSS variables from the Material theme (`--mat-sys-*`) and Web App tokens when writing custom CSS.
- Avoid global overrides that fight component libraries; keep customizations minimal and token‑driven.

