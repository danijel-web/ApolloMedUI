import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Prerender specific static routes if known and desired
  // Example: Prerender the root path (likely dashboard)
  {
    path: '', // Root path
    renderMode: RenderMode.Prerender
  },
  // Add other specific static paths to prerender here if needed
  // { path: 'about', renderMode: RenderMode.Prerender },

  // Use Server-Side Rendering (SSR) or Client-Side Rendering (CSR)
  // for dynamic routes or as a fallback.
  // Using RenderMode.Server assumes SSR is configured.
  // Use RenderMode.Client if you want standard SPA behavior for these routes.
  {
    path: '**', // Fallback for all other routes
    renderMode: RenderMode.Server // Or RenderMode.Client
  }
];
