import '@fontsource/marcellus/latin-400.css';
import '@fontsource/archivo/latin-400.css';
import '@fontsource/archivo/latin-500.css';
import '@fontsource/archivo/latin-600.css';
import './styles.css';

const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- full-page menu (phones and narrow windows) ----------
const button = document.querySelector<HTMLButtonElement>('.menu-btn');
const menu = document.getElementById('menu');
const label = button?.querySelector<HTMLElement>('.menu-btn-label');

function setMenu(open: boolean, returnFocus = true): void {
  if (!button || !menu) return;
  button.setAttribute('aria-expanded', String(open));
  if (label) label.textContent = open ? 'Close' : 'Menu';
  menu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
  if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
  else if (returnFocus) button.focus();
}

if (button && menu) {
  button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setMenu(false, false);
  });
  document.addEventListener('keydown', (e) => {
    if (menu.hidden) return;
    if (e.key === 'Escape') { setMenu(false); return; }
    if (e.key !== 'Tab') return;
    // Keep focus inside the open menu and its close button.
    const stops = [button, ...menu.querySelectorAll<HTMLElement>('a')];
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches && !menu.hidden) setMenu(false, false); });
}

// ---------- scroll reveals ----------
// The "motion" class is what hides things first, so without this script (or with reduced motion) everything is simply visible.
const targets = document.querySelectorAll<HTMLElement>('.rv, [data-build]');
if (!reduced && 'IntersectionObserver' in window && targets.length) {
  root.classList.add('motion');
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
}

// ---------- copy the email address (mailto does nothing on machines without a mail app) ----------
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
  const note = btn.parentElement?.querySelector<HTMLElement>('.copy-note');
  const original = btn.textContent ?? 'Copy address';
  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy ?? '';
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = 'Copied';
      if (note) note.textContent = `${value} is on your clipboard.`;
    } catch {
      if (note) note.textContent = `Copy this address: ${value}`;
    }
    window.setTimeout(() => { btn.textContent = original; if (note) note.textContent = ''; }, 2400);
  });
});
