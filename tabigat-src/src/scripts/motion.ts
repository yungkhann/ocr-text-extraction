/**
 * Editorial motion layer (Atlas register only). MOTION_SYSTEM.md §3, §5, §10.
 *
 * - Content is in its final state in HTML; this script opts elements into
 *   reveal transitions only when the user allows motion.
 * - Elements already in the first viewport are marked revealed before the
 *   hiding rule applies, so nothing above the fold ever "pops".
 * - No scroll listeners: IntersectionObserver for reveals and header state.
 */
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function initReveals(): void {
  const targets = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  // Index for staggered rows (CSS reads --i).
  for (const group of targets.filter((el) => el.dataset.reveal === 'rows')) {
    [...group.children].forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(Math.min(i, 8))));
  }
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  const viewportBottom = innerHeight;
  for (const el of targets) {
    if (el.getBoundingClientRect().top < viewportBottom) el.classList.add('is-revealed');
  }
  document.documentElement.classList.add('motion-ok');

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        io.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  for (const el of targets) if (!el.classList.contains('is-revealed')) io.observe(el);

  // Content reached by an anchor jump or in-page find must be visible.
  const revealAll = () => targets.forEach((el) => el.classList.add('is-revealed'));
  addEventListener('hashchange', revealAll, { once: true });
  addEventListener('beforeprint', revealAll);
}

/**
 * The header over the hero turns solid when the first content section slides
 * up under it (DESIGN_SYSTEM.md §11.2). The hero is a sticky curtain, so the
 * sentinel sits at the top of the next section, not inside the hero.
 */
function initHeaderState(): void {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const sentinel = document.querySelector<HTMLElement>('[data-header-sentinel]');
  if (!header || !sentinel) return;
  const update = () => {
    const solid = sentinel.getBoundingClientRect().top <= header.offsetHeight;
    header.dataset.solid = String(solid);
    // Re-theme through the grounds system: photo (transparent, Salt text) → light.
    header.dataset.ground = solid ? 'light' : 'photo';
  };
  const io = new IntersectionObserver(update, {
    rootMargin: `-${header.offsetHeight}px 0px 0px 0px`,
    threshold: [0, 1],
  });
  io.observe(sentinel);
  update();
}

export function initMotion(): void {
  initReveals();
  initHeaderState();
}
