/**
 * Disclosure menus and popovers (DESIGN_SYSTEM.md §11.3): a button with
 * `data-disclosure` + `aria-controls` toggles its panel. Opening one closes
 * the others; Esc closes and returns focus; a click outside the trigger's
 * `[data-disclosure-root]` closes it. Not ARIA menus — the items are links.
 * Markup: components/nav/DisclosureMenu.astro (also the map's basemap popover).
 */
const panelOf = (btn: HTMLElement) => document.getElementById(btn.getAttribute('aria-controls') ?? '');

function close(btn: HTMLElement, focus = false): void {
  btn.setAttribute('aria-expanded', 'false');
  const panel = panelOf(btn);
  if (panel) panel.hidden = true;
  if (focus) btn.focus();
}

let globalsBound = false;

export function initDisclosures(root: ParentNode = document): void {
  const triggers = () => [...document.querySelectorAll<HTMLElement>('[data-disclosure]')];
  for (const btn of root.querySelectorAll<HTMLElement>('[data-disclosure]:not([data-disclosure-ready])')) {
    btn.dataset.disclosureReady = '';
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-expanded') === 'true';
      triggers().forEach((other) => other !== btn && close(other));
      btn.setAttribute('aria-expanded', String(!open));
      const panel = panelOf(btn);
      if (panel) panel.hidden = open;
    });
  }
  if (globalsBound) return;
  globalsBound = true;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = triggers().find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) close(open, true);
  });
  document.addEventListener('click', (e) => {
    for (const btn of triggers()) {
      if (btn.getAttribute('aria-expanded') !== 'true') continue;
      const scope = btn.closest('[data-disclosure-root]') ?? btn;
      if (!scope.contains(e.target as Node)) close(btn);
    }
  });
}
