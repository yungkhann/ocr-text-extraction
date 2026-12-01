/** Tiny DOM helpers — the map UI is plain TypeScript, no framework. */

type Attrs = Record<string, string | number | boolean | undefined | null>;
type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: (Child | Child[])[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'class') el.className = String(value);
    else if (key === 'text') el.textContent = String(value);
    else if (key.startsWith('on')) continue;
    else el.setAttribute(key, value === true ? '' : String(value));
  }
  for (const child of children.flat()) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child);
  }
  return el;
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICON_SIZES = { s: 'size-[1em]', m: 'size-[1.25em]', none: '' } as const;
/**
 * Inline sprite icon, decorative — the TypeScript twin of components/ui/Icon.astro
 * (same SVG attributes, same size classes). size "none": the class sets the size.
 */
export function icon(name: string, extraClass = '', size: keyof typeof ICON_SIZES = 'm'): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', `icon shrink-0 ${ICON_SIZES[size]} ${extraClass}`.replace(/\s+/g, ' ').trim());
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.5');
  svg.setAttribute('stroke-linecap', 'square');
  svg.setAttribute('stroke-linejoin', 'miter');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `#${name.startsWith('d-') ? name : `i-${name}`}`);
  svg.append(use);
  return svg;
}

export function qs<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}

/** Field names in the data are raw column names ("Отметка_высот_м"); show them with spaces. */
export function humanize(label: string): string {
  return label.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}
