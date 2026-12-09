// Text fades out as it scrolls up toward the header.
// Applies to anything with class "fx" and to the top-level blocks of post text (.prose).

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let els = [];
let ticking = false;

function update() {
  ticking = false;
  const header = document.getElementById('top');
  const topEdge = header ? header.offsetHeight : 0;
  const band = window.innerHeight * 0.25;
  // At the very top of the page nothing is faded; the effect ramps in over the first 140px of scrolling.
  const strength = Math.min(1, window.scrollY / 140);
  for (const el of els) {
    if (reduceMotion) {
      el.style.opacity = '';
      continue;
    }
    const r = el.getBoundingClientRect();
    let t = (r.bottom - topEdge) / band;
    t = Math.max(0, Math.min(1, t));
    const o = t * t * (3 - 2 * t);
    const faded = 0.04 + 0.96 * o;
    el.style.opacity = (1 - strength * (1 - faded)).toFixed(3);
  }
}

function request() {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(update);
  }
}

export function initFade() {
  els = Array.from(document.querySelectorAll('.fx, .prose > *'));
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  // Fonts and math can change the layout after load.
  window.addEventListener('load', request);
}
