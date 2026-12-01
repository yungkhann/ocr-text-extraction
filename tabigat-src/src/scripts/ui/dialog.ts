/**
 * Modal sheet (e.g. the mobile menu, DESIGN_SYSTEM.md §11.3): focus trap,
 * Esc to close, body scroll lock, focus restored to the opener. Optionally
 * closes itself when a media query starts matching (layout no longer needs it).
 */
export function initSheet(opts: {
  sheet: HTMLElement;
  openButton: HTMLElement;
  closeButton: HTMLElement;
  closeWhen?: string;
}): void {
  const { sheet, openButton, closeButton, closeWhen } = opts;
  const focusables = () =>
    [...sheet.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, textarea')].filter(
      (el) => el.offsetParent !== null,
    );
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') return hide();
    if (e.key !== 'Tab') return;
    const list = focusables();
    const first = list[0];
    const last = list[list.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  function show() {
    sheet.hidden = false;
    openButton.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    closeButton.focus();
  }
  function hide() {
    sheet.hidden = true;
    openButton.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    document.removeEventListener('keydown', onKey);
    openButton.focus();
  }
  openButton.addEventListener('click', show);
  closeButton.addEventListener('click', hide);
  if (closeWhen) matchMedia(closeWhen).addEventListener('change', (e) => e.matches && !sheet.hidden && hide());
}
