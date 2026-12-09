// Shared theme helpers: light/dark switching and reading colours for the canvases.

const root = document.documentElement;
const listeners = [];

export function effectiveTheme() {
  const t = root.getAttribute('data-theme');
  if (t) return t;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function cssVar(name) {
  return getComputedStyle(root).getPropertyValue(name).trim();
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

// Returns the current accent colours as [r, g, b] arrays.
export function getColors() {
  const accent = cssVar('--accent');
  const soft = cssVar('--accent-soft');
  return {
    accent: /^#[0-9a-fA-F]{6}$/.test(accent) ? hexToRgb(accent) : [45, 79, 214],
    soft: /^#[0-9a-fA-F]{6}$/.test(soft) ? hexToRgb(soft) : [220, 227, 250],
  };
}

// Run a function whenever the theme changes.
export function onThemeChange(cb) {
  listeners.push(cb);
}

function notify() {
  listeners.forEach((cb) => cb());
}

window
  .matchMedia('(prefers-color-scheme: dark)')
  .addEventListener('change', notify);

export function initThemeToggle() {
  const btn = document.getElementById('theme');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch (e) {}
    notify();
  });
}
