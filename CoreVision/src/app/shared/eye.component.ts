import { Component, ElementRef, HostListener, afterNextRender, inject, signal } from '@angular/core';

/**
 * Displays the Core Vision logo emblem with a soft ambient glow
 * and subtle pointer-tracking parallax (disabled for reduced motion).
 */
@Component({
  selector: 'cv-eye',
  template: `
    <div class="emblem-wrap" [style.transform]="tilt()">
      <div class="glow" aria-hidden="true"></div>
      <div class="tile">
        <img src="assets/logo-icon.png" width="280" height="280" alt="Core Vision logo emblem" />
      </div>
    </div>
  `,
  styles: `
    :host { display: block; perspective: 900px; }
    .emblem-wrap {
      position: relative;
      display: grid;
      place-items: center;
      padding: 2rem;
      transition: transform .18s ease-out;
      transform-style: preserve-3d;
    }
    .glow {
      position: absolute;
      inset: 10%;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(56, 166, 245, .38) 0%, rgba(27, 79, 178, .22) 55%, transparent 75%);
      filter: blur(28px);
      pointer-events: none;
    }
    .tile {
      position: relative;
      width: min(300px, 100%);
      aspect-ratio: 1;
      border-radius: 36px;
      background: #FFFFFF;
      padding: 1.5rem;
      display: grid;
      place-items: center;
      box-shadow:
        0 28px 60px -18px rgba(0, 0, 0, .55),
        0 0 0 1px rgba(147, 190, 219, .35);
      animation: focusIn .75s cubic-bezier(.16, 1, .3, 1) .15s both;
    }
    .tile img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
    }

    @keyframes focusIn {
      from { opacity: 0; transform: scale(.88); }
      to { opacity: 1; transform: scale(1); }
    }

    @media (prefers-reduced-motion: reduce) {
      .emblem-wrap { transition: none; transform: none !important; }
      .tile { animation: none; opacity: 1; }
    }
  `
})
export class EyeComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly offset = signal({ rx: 0, ry: 0 });
  private reduceMotion = false;

  constructor() {
    afterNextRender(() => {
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
  }

  tilt() {
    const o = this.offset();
    return `rotateX(${o.rx.toFixed(2)}deg) rotateY(${o.ry.toFixed(2)}deg)`;
  }

  @HostListener('window:pointermove', ['$event'])
  onMove(e: PointerEvent) {
    if (this.reduceMotion) return;
    const box = this.host.nativeElement.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dx = (e.clientX - (box.left + box.width / 2)) / 360;
    const dy = (e.clientY - (box.top + box.height / 2)) / 360;
    const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
    this.offset.set({
      rx: clamp(-dy * 10, 10),
      ry: clamp(dx * 10, 10)
    });
  }

  @HostListener('document:pointerleave')
  onLeave() {
    this.offset.set({ rx: 0, ry: 0 });
  }
}