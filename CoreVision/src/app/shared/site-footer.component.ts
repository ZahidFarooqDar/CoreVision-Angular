import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../core/site';

@Component({
  selector: 'cv-footer',
  imports: [RouterLink],
  template: `
    <footer class="foot">
      <div class="wrap grid">
        <div class="who">
          <img src="assets/logo-icon.png" width="44" height="44" alt="" />
          <p><b>{{ site.name }}</b><br />{{ site.location }}</p>
        </div>
        <nav aria-label="Footer">
          <a routerLink="/" fragment="services">Services</a>
          <a routerLink="/" fragment="work">Our work</a>
          <a routerLink="/" fragment="process">How we work</a>
          <a routerLink="/" fragment="contact">Contact</a>
        </nav>
        <nav aria-label="Elsewhere">
          <a [href]="site.social.linkedin" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a [href]="site.social.github" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a [href]="site.social.portfolio" target="_blank" rel="noopener noreferrer">Developer portfolio</a>
          <a [href]="site.nearDrop" target="_blank" rel="noopener noreferrer">NearDrop</a>
        </nav>
      </div>
      <div class="wrap legal">© {{ year }} {{ site.name }}. Client websites remain the property of their owners.</div>
    </footer>
  `,
  styles: `
    .foot { background: #070816; color: #A9AED6; padding: 3.5rem 0 1.5rem; }
    .grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr; gap: 2rem; }
    .who { display: flex; gap: .9rem; align-items: flex-start; }
    .who img { border-radius: 10px; }
    .who p { margin: 0; line-height: 1.5; font-size: .95rem; }
    .who b { color: #fff; font-family: var(--font-display); font-size: 1.05rem; }
    nav { display: flex; flex-direction: column; gap: .6rem; }
    nav a { color: #C9CDEC; text-decoration: none; font-size: .95rem; width: fit-content; }
    nav a:hover { color: #fff; text-decoration: underline; }
    .legal { margin-top: 2.5rem; padding-top: 1.2rem; border-top: 1px solid rgba(255,255,255,.08); font-size: .85rem; }
    @media (max-width: 700px) { .grid { grid-template-columns: 1fr; } }
  `
})
export class SiteFooterComponent {
  readonly site = SITE;
  readonly year = new Date().getFullYear();
}
