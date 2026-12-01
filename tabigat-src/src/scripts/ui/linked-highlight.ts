/**
 * Linked highlight: elements sharing `data-link-group` and `data-link-key`
 * highlight together (`data-hot`) on hover or focus — e.g. a region list and
 * the outline map. An optional `[data-link-label="group"]` shows the hovered
 * item's `data-link-name`. Colour change only; no motion.
 */
export function initLinkedHighlight(group: string): void {
  const members = [...document.querySelectorAll<HTMLElement | SVGElement>(`[data-link-group="${group}"]`)];
  const label = document.querySelector<HTMLElement>(`[data-link-label="${group}"]`);
  const set = (el: HTMLElement | SVGElement | null) => {
    const key = el?.dataset.linkKey ?? null;
    for (const m of members) m.toggleAttribute('data-hot', key !== null && m.dataset.linkKey === key);
    if (label) label.textContent = el?.dataset.linkName ?? ' ';
  };
  for (const m of members) {
    m.addEventListener('pointerenter', () => set(m));
    m.addEventListener('pointerleave', () => set(null));
    m.addEventListener('focus', () => set(m));
    m.addEventListener('blur', () => set(null));
  }
}
