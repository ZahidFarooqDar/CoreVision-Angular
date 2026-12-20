import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageEntry, SHOWCASE_PAGES } from '../core/page.config';
import { SeoService } from '../core/seo.service';
import { FAQS, SERVICES, SITE, STACK, STEPS } from '../core/site';
import { EyeComponent } from '../shared/eye.component';
import { PreviewDialogComponent } from '../shared/preview-dialog.component';
import { SiteFooterComponent } from '../shared/site-footer.component';
import { SiteHeaderComponent } from '../shared/site-header.component';

@Component({
  selector: 'cv-home',
  imports: [RouterLink, EyeComponent, PreviewDialogComponent, SiteFooterComponent, SiteHeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private readonly doc = inject(DOCUMENT);

  readonly site = SITE;
  readonly services = SERVICES;
  readonly steps = STEPS;
  readonly stack = STACK;
  readonly faqs = FAQS;

  readonly clients = SHOWCASE_PAGES;

  readonly featuredLive: PageEntry[] = [
    {
      slug: 'neardrop',
      url: SITE.nearDrop,
      liveUrl: SITE.nearDrop,
      image: 'assets/neardrop.png',
      title: 'NearDrop – Phone to Phone & Laptop File Transfer',
      name: 'NearDrop',
      description: 'Send files and messages between phones and laptops straight from the browser. No sign-up and no app to install.',
      category: 'Product',
      accent: '#396A94'
    },
    {
      slug: 'valley-care',
      url: 'https://www.valleycarecentre.com/',
      liveUrl: 'https://www.valleycarecentre.com/',
      image: 'assets/valleycare.png',
      location: 'Srinagar',
      title: 'Valley Care Centre – Chiropractic, Hijama & Alternative Therapy',
      name: 'Valley Care Centre',
      description: 'Chiropractic, hijama, acupuncture and massage clinic website with mobile-first design and direct Instagram booking.',
      category: 'Live Site',
      accent: '#0E5A63'
    }
  ];

  readonly categories = ['All', ...Array.from(new Set(SHOWCASE_PAGES.map(p => p.category)))];
  readonly filter = signal('All');
  readonly visible = computed(() =>
    this.filter() === 'All' ? this.clients : this.clients.filter(p => p.category === this.filter()));
  readonly kinds = this.categories.length - 1;

  // 3-card spotlight carousel state
  readonly activeWork = signal(0);
  readonly deckSlots = computed(() => {
    const list = this.visible();
    const len = list.length;
    if (len === 0) return [];
    const cur = this.activeWork() % len;

    if (len === 1) {
      return [{ page: list[0], index: 0, pos: 0 as const }];
    }
    if (len === 2) {
      const other = (cur + 1) % len;
      return [
        { page: list[cur], index: cur, pos: 0 as const },
        { page: list[other], index: other, pos: 1 as const }
      ];
    }

    const leftIdx = (cur - 1 + len) % len;
    const rightIdx = (cur + 1) % len;
    return [
      { page: list[leftIdx], index: leftIdx, pos: -1 as const },
      { page: list[cur], index: cur, pos: 0 as const },
      { page: list[rightIdx], index: rightIdx, pos: 1 as const }
    ];
  });

  // Image fallback state per project slug:
  // undefined = try p.image (.png) | 'jpg' = try .jpg | 'none' = show initials
  private readonly imgState = signal<Record<string, 'jpg' | 'none'>>({});

  readonly preview = signal<PageEntry | null>(null);
  private opener: HTMLElement | null = null;

  // Contact form
  readonly name = signal('');
  readonly message = signal('');
  readonly touched = signal(false);
  readonly hasWhatsApp = !!SITE.contact.whatsapp;
  readonly hasEmail = !!SITE.contact.email;
  readonly hasForm = this.hasWhatsApp || this.hasEmail;
  readonly valid = computed(() => !!this.name().trim() && !!this.message().trim());

  readonly waLink = computed(() => {
    const digits = SITE.contact.whatsapp.replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encodeURIComponent(this.body())}`;
  });
  readonly mailLink = computed(() =>
    `mailto:${SITE.contact.email}?subject=${encodeURIComponent('Project enquiry from ' + this.name().trim())}&body=${encodeURIComponent(this.body())}`);

  constructor() {
    inject(SeoService).set({
      title: 'Core Vision – Websites and Software for Businesses in Kashmir',
      description: 'Core Vision builds business websites, web apps and backends in Srinagar, Kashmir. See live client sites and start your project.',
      path: '/'
    });
  }

  private body() {
    return `Hello Core Vision, I am ${this.name().trim() || '(my name)'}.\n\n${this.message().trim()}`;
  }

  imageSrc(p: PageEntry): string | null {
    if (!p.image) return null;
    const state = this.imgState()[p.slug];
    if (state === 'none') return null;
    if (state === 'jpg') return p.image.replace(/\.(png|jpeg|jpg)$/i, '.jpg');
    return p.image;
  }

  onImageError(p: PageEntry) {
    const current = this.imgState()[p.slug];
    if (!current && p.image && /\.png$/i.test(p.image)) {
      this.imgState.update(s => ({ ...s, [p.slug]: 'jpg' }));
    } else {
      this.imgState.update(s => ({ ...s, [p.slug]: 'none' }));
    }
  }

  setFilter(category: string) {
    this.filter.set(category);
    this.activeWork.set(0);
  }

  prevWork() {
    const len = this.visible().length;
    if (len < 2) return;
    this.activeWork.update(i => (i - 1 + len) % len);
  }

  nextWork() {
    const len = this.visible().length;
    if (len < 2) return;
    this.activeWork.update(i => (i + 1) % len);
  }

  goToWork(index: number) {
    this.activeWork.set(index);
  }

  openPreview(p: PageEntry) {
    this.opener = this.doc.activeElement as HTMLElement | null;
    this.preview.set(p);
  }

  closePreview() {
    this.preview.set(null);
    queueMicrotask(() => this.opener?.focus());
  }

  guard(e: Event) {
    this.touched.set(true);
    if (!this.valid()) e.preventDefault();
  }

  onName(e: Event) { this.name.set((e.target as HTMLInputElement).value); }
  onMessage(e: Event) { this.message.set((e.target as HTMLTextAreaElement).value); }

  /** Two letters for the coloured tile when a client has no image. */
  initials(name: string) {
    const words = name.replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(w => w && w.toLowerCase() !== 'the');
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  /** Black or white text, whichever reads better on the client's colour. */
  textOn(hex: string) {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum > 0.35 ? '#10122B' : '#FFFFFF';
  }
}