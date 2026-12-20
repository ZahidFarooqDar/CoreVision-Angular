import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '404', loadComponent: () => import('./pages/not-found.component').then(m => m.NotFoundComponent) },
  // Client sites. In production each one is a real file at /<slug>/ (see scripts/postbuild.mjs);
  // this route only serves them while running `ng start`.
  { path: ':slug', loadComponent: () => import('./pages/page-viewer.component').then(m => m.PageViewerComponent) },
  { path: '**', loadComponent: () => import('./pages/not-found.component').then(m => m.NotFoundComponent) }
];
