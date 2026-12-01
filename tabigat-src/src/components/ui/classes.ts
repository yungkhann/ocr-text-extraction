/**
 * Class recipes shared by Astro components and DOM built in TypeScript (the
 * map). One source of truth per primitive; Tailwind finds these literals here.
 * DESIGN_SYSTEM.md §8 (buttons), §17.7 (forms), §17.9 (feedback).
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';
export type ButtonSize = 's' | 'm' | 'l';

// Each CSS property comes from exactly one of base / size / variant (border
// colour included): Tailwind does not resolve same-property conflicts by class order.
const buttonBase =
  'group/action inline-flex items-center justify-center rounded-control border font-sans leading-[1.2] font-medium no-underline [font-variation-settings:"FLAR"_0] transition-[background-color,border-color,color] duration-(--dur-fast) ease-standard [-webkit-tap-highlight-color:transparent] active:translate-y-px forced-colors:border-[ButtonText] aria-disabled:cursor-not-allowed aria-disabled:border-transparent aria-disabled:bg-mist aria-disabled:text-ink-3 disabled:cursor-not-allowed disabled:border-transparent disabled:bg-mist disabled:text-ink-3';
const buttonSizes: Record<ButtonSize, string> = {
  s: 'min-h-10 px-4 text-ui-s pointer-coarse:min-h-11',
  m: 'min-h-12 px-6 text-ui',
  l: 'min-h-14 px-7 text-ui',
};
const buttonTextSizes: Record<ButtonSize, string> = {
  s: 'min-h-10 px-0 text-ui-s pointer-coarse:min-h-11',
  m: 'min-h-12 px-0 text-ui',
  l: 'min-h-14 px-0 text-ui',
};
const buttonVariants: Record<ButtonVariant, string> = {
  primary: 'gap-3 border-transparent bg-(--primary-bg) text-(--primary-text) hover:bg-(--primary-bg-hover)',
  secondary: 'gap-3 bg-transparent text-(--text) border-(--control-border) hover:bg-(--hover-fill)',
  outline: 'gap-3 bg-transparent text-inherit border-current hover:bg-(--hover-fill)',
  text: 'gap-2 border-transparent bg-transparent text-(--text) hover:underline hover:decoration-1 hover:underline-offset-[0.25em]',
};

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'm'): string {
  const sizeClass = variant === 'text' ? buttonTextSizes[size] : buttonSizes[size];
  return `${buttonBase} ${sizeClass} ${buttonVariants[variant]}`;
}

/** Indeterminate 2 px bar; static under reduced motion. */
export const progressClass =
  'block h-0.5 animate-progress [background:linear-gradient(90deg,transparent,var(--text)_50%,transparent)_0_0/40%_100%_no-repeat,var(--rule)] motion-reduce:animate-none motion-reduce:[background:var(--text)]';

export type NoticeTone = 'info' | 'error' | 'success';
const noticeTones: Record<NoticeTone, string> = {
  info: 'bg-info-bg px-4 py-3 text-ink',
  error: 'text-(--error)',
  success: 'text-success',
};
export function noticeClass(tone: NoticeTone = 'info'): string {
  return `flex flex-wrap items-center gap-x-3 gap-y-2 text-ui-s ${noticeTones[tone]}`;
}

export const checkRowClass = 'flex min-h-10 cursor-pointer items-center gap-3 text-ui-s';
export const checkInputClass = 'size-[18px] shrink-0 accent-ink';
