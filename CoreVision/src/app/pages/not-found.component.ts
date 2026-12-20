import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../core/seo.service';
import { SiteFooterComponent } from '../shared/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header.component';

@Component({
  selector: 'cv-not-found',
  imports: [RouterLink, SiteHeaderComponent, SiteFooterComponent],
  template: `
    <cv-header />
    <main class="nf">
      <div class="wrap">
        <h1>We could not find that page</h1>
        <p>The address may have changed or been typed wrong. You can go back to the home page and find what you need from there.</p>
        <a class="btn" routerLink="/">Go to the home page</a>
      </div>
    </main>
    <cv-footer />
  `,
  styles: `
    .nf { padding: clamp(4rem, 10vw, 8rem) 0; min-height: 60vh; background: var(--paper); }
    h1 { font-family: var(--font-display); font-weight: 800; font-size: clamp(2rem, 4.5vw, 3.2rem); letter-spacing: -.03em; margin: 0 0 1rem; max-width: 18ch; }
    p { max-width: 46ch; color: var(--muted); margin: 0 0 1.75rem; }
    .btn { display: inline-flex; padding: .85rem 1.4rem; border-radius: 8px; background: var(--iris); color: #fff; font-weight: 700; text-decoration: none; }
    .btn:hover { background: #6B5CF0; }
  `
})
export class NotFoundComponent {
  constructor() {
    inject(SeoService).set({
      title: 'Page not found – Core Vision',
      description: 'This page could not be found.',
      path: '/404',
      noindex: true
    });
  }
}
