/**
 * Cross-fade stage (MOTION_SYSTEM.md §4.3). A stage `[data-crossfade="name"]`
 * holds items `[data-crossfade-item="key"]`; any element with
 * `data-crossfade-target="name"` + `data-crossfade-key="key"` activates its item
 * on hover intent (80 ms) or immediately on focus. Inactive items are `inert`.
 * Markup: components/media/CrossfadeStage.astro.
 */
export function initCrossfades(): void {
  for (const stage of document.querySelectorAll<HTMLElement>('[data-crossfade]:not([data-crossfade-ready])')) {
    stage.dataset.crossfadeReady = '';
    const name = stage.dataset.crossfade ?? '';
    const items = [...stage.querySelectorAll<HTMLElement>('[data-crossfade-item]')];
    const activate = (key: string) => {
      for (const item of items) {
        const on = item.dataset.crossfadeItem === key;
        item.dataset.active = String(on);
        item.inert = !on;
      }
    };
    let timer = 0;
    for (const trigger of document.querySelectorAll<HTMLElement>(`[data-crossfade-target="${name}"]`)) {
      const key = trigger.dataset.crossfadeKey;
      if (!key) continue;
      trigger.addEventListener('pointerenter', () => {
        clearTimeout(timer);
        timer = window.setTimeout(() => activate(key), 80);
      });
      trigger.addEventListener('pointerleave', () => clearTimeout(timer));
      trigger.addEventListener('focus', () => activate(key));
    }
  }
}
