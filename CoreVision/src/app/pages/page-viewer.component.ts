import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { PAGES } from '../core/page.config';
import { SeoService } from '../core/seo.service';
import { NotFoundComponent } from './not-found.component';

/**
 * Development helper: while running `npm start` it shows a client page from
 * src/assets/pages/. In the production build every client page is a real file
 * at /<slug>/ and this component is never used.
 */
@Component({
  selector: 'cv-page-viewer',
  imports: [NotFoundComponent],
  template: `
    @if (entry(); as e) {
      <iframe class="site" [src]="src()" [title]="e.name"></iframe>
    } @else {
      <cv-not-found />
    }
  `,
  styles: `.site { position: fixed; inset: 0; width: 100%; height: 100%; border: 0; background: #fff; }`
})
export class PageViewerComponent {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly slug = inject(ActivatedRoute).snapshot.paramMap.get('slug');

  readonly entry = computed(() => PAGES.find(p => p.slug === this.slug) ?? null);
  readonly src = computed(() => this.sanitizer.bypassSecurityTrustResourceUrl(`/assets/pages/${this.entry()?.file ?? ''}`));

  constructor() {
    const e = this.entry();
    if (e) inject(SeoService).set({ title: e.title, description: e.description, path: `/${e.slug}/` });
  }
}
