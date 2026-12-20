import { DOCUMENT } from '@angular/common';
import { Component, DestroyRef, ElementRef, afterNextRender, computed, inject, input, output, signal, viewChild } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PageEntry } from '../core/page.config';

/** Shows a real client site inside a desktop or phone frame. */
@Component({
  selector: 'cv-preview',
  template: `
    <div class="scrim" (click)="closed.emit()">
      <div #dlg class="dlg" role="dialog" aria-modal="true" tabindex="-1"
           [attr.aria-label]="'Live preview of ' + page().name"
           (click)="$event.stopPropagation()" (keydown)="onKey($event)">
        <div class="top">
          <div class="id">
            <strong>{{ page().name }}</strong>
            <span>{{ page().category }}</span>
          </div>
          <div class="tools">
            <div class="seg" role="group" aria-label="Preview size">
              <button type="button" [attr.aria-pressed]="device() === 'desktop'" (click)="device.set('desktop')">Desktop</button>
              <button type="button" [attr.aria-pressed]="device() === 'phone'" (click)="device.set('phone')">Phone</button>
            </div>
            <a class="open" [href]="url()" target="_blank" rel="noopener noreferrer">Open full site</a>
            <button #close class="x" type="button" aria-label="Close preview" (click)="closed.emit()">&#10005;</button>
          </div>
        </div>
        <div class="stage" [class.phone]="device() === 'phone'">
          <div class="frame">
            <iframe [src]="src()" [title]="'Preview of ' + page().name" loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: `
    .scrim { position: fixed; inset: 0; z-index: 100; background: rgba(30, 11, 9, .78); backdrop-filter: blur(6px); display: grid; place-items: center; padding: 1rem; }
    .dlg { width: min(1180px, 100%); height: min(860px, 100%); background: #1E0B09; color: #FEFEFE; border-radius: 14px;
      display: flex; flex-direction: column; overflow: hidden; border: 1px solid rgba(147, 190, 219, .24); outline: none;
      animation: vertexScaleIn .3s cubic-bezier(0.16, 1, 0.3, 1) both; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .75rem 1rem; flex-wrap: wrap;
      border-bottom: 1px solid rgba(255,255,255,.12); background: #26100D; }
    .id { display: flex; flex-direction: column; line-height: 1.25; }
    .id strong { font-family: var(--font-display); font-size: 1.05rem; }
    .id span { font-size: .8rem; color: #93BEDB; }
    .tools { display: flex; align-items: center; gap: .6rem; flex-wrap: wrap; }
    .seg { display: inline-flex; border: 1px solid rgba(255,255,255,.22); border-radius: 8px; overflow: hidden; }
    .seg button { background: transparent; color: #E5EDF4; border: 0; padding: .45rem .85rem; font: inherit; font-size: .875rem; cursor: pointer; transition: background .2s ease; }
    .seg button[aria-pressed='true'] { background: #B02310; color: #FEFEFE; font-weight: 700; }
    .open { color: #FEFEFE; font-size: .875rem; padding: .45rem .85rem; border: 1px solid rgba(147, 190, 219, .45); border-radius: 8px; text-decoration: none; transition: background .2s ease; }
    .open:hover { background: rgba(57, 106, 148, .35); }
    .x { width: 36px; height: 36px; border-radius: 8px; border: 1px solid rgba(255,255,255,.28); background: transparent; color: #FEFEFE; cursor: pointer; font-size: 1rem; transition: background .2s ease, border-color .2s ease; }
    .x:hover { background: rgba(176, 35, 16, .35); border-color: #B02310; }
    .stage { flex: 1; min-height: 0; display: grid; place-items: center; padding: 1rem; background: #140806; }
    .frame { width: 100%; height: 100%; background: #FEFEFE; border-radius: 8px; overflow: hidden; transition: width .35s cubic-bezier(0.16, 1, 0.3, 1); }
    .stage.phone .frame { width: min(390px, 100%); border-radius: 26px; border: 8px solid #354B62; }
    iframe { width: 100%; height: 100%; border: 0; display: block; background: #FEFEFE; }
    @media (max-width: 640px) {
      .scrim { padding: 0; } .dlg { height: 100%; border-radius: 0; }
      .seg { display: none; }
    }
  `
})
export class PreviewDialogComponent {
  readonly page = input.required<PageEntry>();
  readonly closed = output<void>();

  readonly device = signal<'desktop' | 'phone'>('desktop');
  readonly url = computed(() => this.page().liveUrl || this.page().url);
  readonly src = computed<SafeResourceUrl>(() => this.sanitizer.bypassSecurityTrustResourceUrl(this.url()));

  private readonly sanitizer = inject(DomSanitizer);
  private readonly doc = inject(DOCUMENT);
  private readonly closeBtn = viewChild.required<ElementRef<HTMLButtonElement>>('close');
  private readonly dlg = viewChild.required<ElementRef<HTMLElement>>('dlg');

  constructor() {
    // Lock page scroll while the dialog is open, and focus the close button.
    afterNextRender(() => {
      this.doc.documentElement.classList.add('dialog-open');
      this.closeBtn().nativeElement.focus();
    });
    inject(DestroyRef).onDestroy(() => this.doc.documentElement.classList.remove('dialog-open'));
  }

  onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') { this.closed.emit(); return; }
    if (e.key !== 'Tab') return;
    // Keep keyboard focus inside the dialog.
    const items = Array.from(this.dlg().nativeElement.querySelectorAll<HTMLElement>('button, a[href]'));
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    const active = this.doc.activeElement;
    if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }
}