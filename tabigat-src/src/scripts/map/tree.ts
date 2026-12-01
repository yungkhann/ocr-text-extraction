import type { ApiFolder, ApiLayer } from './api.ts';
import { h, icon } from './dom.ts';
import { localName, isUsableName } from '../../lib/names.ts';
import type { Locale } from '../../i18n/locales.ts';

export interface LayerEntry {
  id: string;
  layer: ApiLayer;
  name: string;
  /** Folder names from the domain down to the layer's parent. */
  path: string[];
  domainKey: string;
}

interface FolderNode {
  kind: 'folder';
  id: string;
  name: string;
  children: TreeNode[];
  count: number;
}
interface LayerNode {
  kind: 'layer';
  entry: LayerEntry;
}
type TreeNode = FolderNode | LayerNode;

/** Most folders have orderNumber = null; then the API's own order is authoritative (stable sort). */
const byOrder = (a: ApiFolder, b: ApiFolder) =>
  a.orderNumber === null || b.orderNumber === null ? 0 : a.orderNumber - b.orderNumber;

/**
 * Normalise one domain's API tree: drop non-public items and empty folders,
 * unwrap single-child wrapper folders («Қоғамдық қол жетімділік»), and keep
 * the live order (sub-folders by orderNumber, then layers in API order).
 */
export function normaliseDomainTree(
  root: ApiFolder,
  domainKey: string,
  domainName: string,
  locale: Locale,
  registry: Map<string, LayerEntry>,
): TreeNode[] {
  let level = root;
  while ((level.children?.length ?? 0) === 1 && (level.layers?.length ?? 0) === 0) level = level.children![0]!;

  const walk = (folder: ApiFolder, path: string[]): TreeNode[] => {
    const folders = (folder.children ?? [])
      .filter((f) => f.isPublic)
      .sort(byOrder)
      .map((f): FolderNode | null => {
        const name = localName(f, locale);
        if (!isUsableName(name)) return null;
        const children = walk(f, [...path, name]);
        const count = children.reduce((n, c) => n + (c.kind === 'layer' ? 1 : c.count), 0);
        return count > 0 ? { kind: 'folder', id: f.id, name, children, count } : null;
      })
      .filter((n): n is FolderNode => n !== null);

    const layers = (folder.layers ?? [])
      .filter((l) => l.isPublic && l.layername)
      .map((l): LayerNode | null => {
        const name = localName(l, locale);
        if (!isUsableName(name)) return null;
        const entry: LayerEntry = { id: l.id, layer: l, name, path, domainKey };
        registry.set(l.id, entry);
        return { kind: 'layer', entry };
      })
      .filter((n): n is LayerNode => n !== null);

    return [...folders, ...layers];
  };
  return walk(level, [domainName]);
}

export function countLeaves(nodes: TreeNode[]): number {
  return nodes.reduce((n, c) => n + (c.kind === 'layer' ? 1 : c.count), 0);
}

export function renderNodes(nodes: TreeNode[], countText: (n: number) => string): HTMLElement[] {
  return nodes.map((node) => {
    if (node.kind === 'layer') {
      const { entry } = node;
      return h(
        'label',
        { class: 'layer-row', 'data-layer-id': entry.id },
        h('input', { type: 'checkbox', value: entry.id, 'data-layer-toggle': true }),
        h('span', { class: 'lname', text: entry.name }),
      );
    }
    return h(
      'details',
      { class: 'folder', 'data-folder-id': node.id },
      h('summary', {}, icon('chevron-right', 'chev', 's'), h('span', { text: node.name }), h('span', { class: 'count', text: countText(node.count) })),
      h('div', { class: 'children' }, renderNodes(node.children, countText)),
    );
  });
}
