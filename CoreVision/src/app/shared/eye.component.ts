import { Component, ElementRef, HostListener, afterNextRender, inject, signal } from '@angular/core';

/**
 * The Core Vision mark, drawn in SVG. It draws itself once on load,
 * then the pupil follows the pointer (disabled for people who prefer reduced motion).
 */
@Component({
  selector: 'cv-eye',
  template: `
    <svg #svg class="eye" viewBox="0 0 400 260" role="img" aria-label="Core Vision eye mark">
      <defs>
        <linearGradient id="cvStroke" x1="20" y1="40" x2="380" y2="220" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#7A6BFF" />
          <stop offset="1" stop-color="#38A6F5" />
        </linearGradient>
        <radialGradient id="cvPupil" cx="38%" cy="32%" r="75%">
          <stop offset="0" stop-color="#8EC3FF" />
          <stop offset="1" stop-color="#4B6BFF" />
        </radialGradient>
        <filter id="cvGlow" x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <path class="almond glow" filter="url(#cvGlow)" pathLength="1"
            d="M20 130C84 44 316 44 380 130C316 216 84 216 20 130Z" />
      <path class="almond" pathLength="1" d="M20 130C84 44 316 44 380 130C316 216 84 216 20 130Z" />

      <g class="track-ring" [style.transform]="ringShift()">
        <circle class="ring" cx="200" cy="130" r="62" />
        <g class="ticks">
          <line x1="200" y1="36" x2="200" y2="50" />
          <line x1="200" y1="210" x2="200" y2="224" />
          <line x1="106" y1="130" x2="120" y2="130" />
          <line x1="280" y1="130" x2="294" y2="130" />
          <line x1="133" y1="63" x2="143" y2="73" />
          <line x1="267" y1="63" x2="257" y2="73" />
          <line x1="133" y1="197" x2="143" y2="187" />
          <line x1="267" y1="197" x2="257" y2="187" />
        </g>
      </g>
      <g class="track-pupil" [style.transform]="pupilShift()">
        <circle class="pupil" cx="200" cy="130" r="34" fill="url(#cvPupil)" />
        <circle class="spark" cx="214" cy="116" r="7" />
      </g>
    </svg>
  `,
  styles: `
    :host { display: block; }
    .eye { width: 100%; height: auto; overflow: visible; }

    .almond { fill: none; stroke: url(#cvStroke); stroke-width: 11; stroke-linejoin: round;
      stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw 1.5s cubic-bezier(.6,.05,.2,1) .15s forwards; }
    .almond.glow { opacity: .5; stroke-width: 14; }

    .ring { fill: none; stroke: url(#cvStroke); stroke-width: 8; }
    .ticks line { stroke: #5C9BFF; stroke-width: 4; stroke-linecap: butt; }
    .pupil { filter: drop-shadow(0 0 14px rgba(91, 140, 255, .7)); }
    .spark { fill: #F4F7FF; }

    .track-ring, .track-pupil { transition: transform .16s ease-out; }
    .ring, .ticks, .pupil, .spark { transform-box: fill-box; transform-origin: center; opacity: 0; animation: focus .7s ease-out forwards; }
    .ring { animation-delay: 1.0s; }
    .ticks { animation-delay: 1.15s; }
    .pupil { animation-delay: 1.3s; }
    .spark { animation-delay: 1.55s; }

    @keyframes draw { to { stroke-dashoffset: 0; } }
    @keyframes focus { from { opacity: 0; transform: scale(.7); } to { opacity: 1; transform: scale(1); } }

    @media (prefers-reduced-motion: reduce) {
      .almond { animation: none; stroke-dashoffset: 0; }
      .ring, .ticks, .pupil, .spark { animation: none; opacity: 1; }
      .track-ring, .track-pupil { transition: none; }
    }
  `
})
export class EyeComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly offset = signal({ x: 0, y: 0 });
  private reduceMotion = false;

  constructor() {
    afterNextRender(() => {
      this.reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
  }

  ringShift() { const o = this.offset(); return `translate(${(o.x * 0.35).toFixed(1)}px, ${(o.y * 0.35).toFixed(1)}px)`; }
  pupilShift() { const o = this.offset(); return `translate(${o.x.toFixed(1)}px, ${o.y.toFixed(1)}px)`; }

  @HostListener('window:pointermove', ['$event'])
  onMove(e: PointerEvent) {
    if (this.reduceMotion) return;
    const box = this.host.nativeElement.getBoundingClientRect();
    if (!box.width) return;
    const dx = e.clientX - (box.left + box.width / 2);
    const dy = e.clientY - (box.top + box.height / 2);
    const dist = Math.hypot(dx, dy) || 1;
    const strength = Math.min(dist / 420, 1);
    this.offset.set({ x: (dx / dist) * strength * 24, y: (dy / dist) * strength * 13 });
  }

  @HostListener('document:pointerleave')
  onLeave() { this.offset.set({ x: 0, y: 0 }); }
}
