import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../core/site';

interface LiveSite {
  name: string;
  label: string;
  url: string;
}

@Component({
  selector: 'cv-header',
  imports: [RouterLink],
  template: `
    <header class="bar">
      <div class="wrap row">
        <a class="brand" routerLink="/" aria-label="Core Vision Software Development, home" (click)="closeAll()">
          <img class="brand-logo" src="assets/logo-icon.png" width="40" height="40" alt="Core Vision logo" />
          <span class="brand-text"><b>Core Vision</b><span>Software Development</span></span>
        </a>

        <nav id="site-nav" class="nav" [class.open]="open()" aria-label="Main">
          @for (l of links; track l.id) {
            <a routerLink="/" [fragment]="l.id" (click)="closeAll()">{{ l.label }}</a>
          }

          <!-- Live Websites dropdown -->
          <div class="live-wrap">
            <button
              type="button"
              class="live-btn"
              [attr.aria-expanded]="liveOpen()"
              aria-haspopup="menu"
              (click)="toggleLive($event)">
              <span class="live-dot" aria-hidden="true"></span>
              <span>Live Websites</span>
              <span class="chev" aria-hidden="true">▾</span>
            </button>

            @if (liveOpen()) {
              <div class="live-menu" role="menu" aria-label="Live websites">
                @for (item of liveSites; track item.url) {
                  <a
                    role="menuitem"
                    [href]="item.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    (click)="closeAll()">
                    <strong>{{ item.name }}</strong>
                    <span>{{ item.label }} ↗</span>
                  </a>
                }
              </div>
            }
          </div>

          <a class="cta" routerLink="/" fragment="contact" (click)="closeAll()">Start a project</a>
        </nav>

        <button class="burger" type="button" [attr.aria-expanded]="open()" aria-controls="site-nav"
                aria-label="Menu" (click)="toggleMenu()">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `,
  styles: `
    .bar {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(30, 11, 9, .94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(147, 190, 219, .14);
    }
    .row { display: flex; align-items: center; justify-content: space-between; min-height: 68px; gap: 1rem; }
    .brand { display: flex; align-items: center; gap: .75rem; color: #FEFEFE; text-decoration: none; }
    .brand-logo {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background: #FFFFFF;
      padding: 2px;
      object-fit: contain;
      display: block;
      box-shadow: 0 4px 12px rgba(0, 0, 0, .25);
    }
    .brand-text { display: flex; flex-direction: column; line-height: 1.1; }
    .brand-text b { font-family: var(--font-display); font-size: 1.1rem; font-weight: 700; letter-spacing: -.01em; }
    .brand-text span { font-size: .75rem; color: #93BEDB; }

    .nav { display: flex; align-items: center; gap: 1.35rem; }
    .nav > a {
      color: #E5EDF4;
      text-decoration: none;
      font-size: .95rem;
      font-weight: 500;
      transition: color .2s ease;
    }
    .nav > a:hover { color: #FEFEFE; }

    /* Live Websites button & dropdown */
    .live-wrap { position: relative; }
    .live-btn {
      display: inline-flex;
      align-items: center;
      gap: .45rem;
      padding: .52rem .9rem;
      border-radius: 8px;
      border: 1px solid rgba(147, 190, 219, .38);
      background: rgba(57, 106, 148, .22);
      color: #FEFEFE;
      font: inherit;
      font-size: .9rem;
      font-weight: 600;
      cursor: pointer;
      transition: background .2s ease, border-color .2s ease, transform .2s ease;
    }
    .live-btn:hover {
      background: rgba(57, 106, 148, .4);
      border-color: #93BEDB;
      transform: translateY(-1px);
    }
    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #4ADE80;
      box-shadow: 0 0 0 3px rgba(74, 222, 128, .22);
    }
    .chev { font-size: .75rem; opacity: .85; }

    .live-menu {
      position: absolute;
      top: calc(100% + 10px);
      right: 0;
      min-width: 245px;
      background: #1E0B09;
      border: 1px solid rgba(147, 190, 219, .24);
      border-radius: 12px;
      padding: .4rem;
      box-shadow: 0 18px 40px -12px rgba(0, 0, 0, .55);
      display: grid;
      gap: .25rem;
      animation: vertexScaleIn .2s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    .live-menu a {
      display: flex;
      flex-direction: column;
      padding: .65rem .8rem;
      border-radius: 8px;
      text-decoration: none;
      transition: background .18s ease;
    }
    .live-menu a:hover { background: rgba(57, 106, 148, .28); }
    .live-menu strong { font-size: .92rem; color: #FEFEFE; }
    .live-menu span { font-size: .78rem; color: #93BEDB; }

    .nav .cta {
      background: var(--iris);
      color: #FEFEFE;
      padding: .6rem 1.05rem;
      border-radius: 8px;
      font-weight: 700;
      transition: background .2s ease, transform .2s ease;
    }
    .nav .cta:hover { background: var(--oxblood); transform: translateY(-1px); }

    .burger {
      display: none;
      width: 44px;
      height: 44px;
      border: 1px solid rgba(147, 190, 219, .28);
      border-radius: 10px;
      background: transparent;
      cursor: pointer;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }
    .burger span { width: 20px; height: 2px; background: #FEFEFE; border-radius: 2px; }

    @media (max-width: 940px) {
      .burger { display: flex; }
      .nav {
        position: absolute;
        inset: 68px 0 auto 0;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        background: #1E0B09;
        border-bottom: 1px solid rgba(147, 190, 219, .18);
        padding: .5rem 1.5rem 1.2rem;
        display: none;
      }
      .nav.open { display: flex; }
      .nav > a { padding: .9rem 0; border-bottom: 1px solid rgba(255, 255, 255, .07); }
      .live-wrap { margin-top: .75rem; }
      .live-btn { width: 100%; justify-content: center; padding: .7rem 1rem; }
      .live-menu { position: static; margin-top: .5rem; box-shadow: none; background: rgba(254, 254, 254, .04); }
      .nav .cta { margin-top: .75rem; text-align: center; border-bottom: 0; }
    }
  `
})
export class SiteHeaderComponent {
  readonly open = signal(false);
  readonly liveOpen = signal(false);
  readonly site = SITE;

  readonly links = [
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Our work' },
    { id: 'process', label: 'How we work' },
    { id: 'about', label: 'About' },
    { id: 'faq', label: 'FAQ' }
  ];

  readonly liveSites: LiveSite[] = [
    {
      name: 'NearDrop',
      label: 'neardropservice.onrender.com',
      url: 'https://neardropservice.onrender.com/'
    },
    {
      name: 'Valley Care Centre',
      label: 'valleycarecentre.com',
      url: 'https://www.valleycarecentre.com/'
    }
  ];

  private readonly el = inject(ElementRef<HTMLElement>);

  toggleMenu() {
    this.open.update(v => !v);
    if (!this.open()) this.liveOpen.set(false);
  }

  toggleLive(e: Event) {
    e.stopPropagation();
    this.liveOpen.update(v => !v);
  }

  closeAll() {
    this.open.set(false);
    this.liveOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: Event) {
    if (!this.el.nativeElement.contains(e.target as Node)) {
      this.liveOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.liveOpen.set(false);
  }
}