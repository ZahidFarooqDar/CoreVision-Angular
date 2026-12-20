import { RenderMode, ServerRoute } from '@angular/ssr';

// The home page and the 404 page are written to plain HTML at build time so search
// engines (and visitors on slow phones) get the content immediately.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: '404', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client }
];
