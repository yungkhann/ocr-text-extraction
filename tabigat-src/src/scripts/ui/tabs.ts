/**
 * WAI-ARIA tabs (DESIGN_SYSTEM.md §17.8): roving tabindex, ←/→, Home/End.
 * Markup: components/ui/Tabs.astro + TabPanel.astro.
 */
export function selectTab(list: HTMLElement, name: string, focus = false): void {
  for (const tab of list.querySelectorAll<HTMLButtonElement>('[role="tab"]')) {
    const on = tab.dataset.tab === name;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
    if (panel) panel.hidden = !on;
    if (on && focus) tab.focus();
  }
  list.dispatchEvent(new CustomEvent('tabs:change', { detail: { name }, bubbles: true }));
}

export function initTabs(root: ParentNode = document): void {
  for (const list of root.querySelectorAll<HTMLElement>('[data-tabs]:not([data-tabs-ready])')) {
    list.dataset.tabsReady = '';
    const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => selectTab(list, tab.dataset.tab ?? ''));
      tab.addEventListener('keydown', (e) => {
        const next =
          e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (next === null) return;
        e.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        if (target) selectTab(list, target.dataset.tab ?? '', true);
      });
    });
  }
}
