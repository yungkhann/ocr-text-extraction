/**
 * Refreshes src/data/domains.snapshot.json from the public Tabigat API:
 * the five domain folders, their descriptions and their layer groups.
 *
 * The home page reads layer names and counts from this snapshot instead of
 * hard-coding them (HOMEPAGE_PLAN.md §5: "layer lists and counts are data").
 * It runs before every build (npm run build → prebuild) and keeps the previous
 * snapshot if the API is unreachable, so builds never fail on network issues.
 */
import { writeFile } from 'node:fs/promises';

const API = process.env.PUBLIC_TABIGAT_API ?? 'https://tabigat.gov.kz/api/v1/gis/main';
const OUT = new URL('../src/data/domains.snapshot.json', import.meta.url);

interface ApiLayer {
  id: string;
  nameKk: string | null;
  nameRu: string | null;
  isPublic: boolean;
}
interface ApiFolder {
  id: string;
  nameKk: string | null;
  nameRu: string | null;
  descriptionKk: string | null;
  descriptionRu: string | null;
  isPublic: boolean;
  orderNumber: number | null;
  children?: ApiFolder[];
  layers?: ApiLayer[];
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(45_000),
  });
  if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
  return (await res.json()) as T;
}

const countLayers = (f: ApiFolder): number =>
  (f.layers ?? []).filter((l) => l.isPublic).length + (f.children ?? []).reduce((n, c) => n + countLayers(c), 0);

const clean = (s: string | null) => (s ?? '').replace(/\u200B/g, '').trim();

/**
 * Each domain holds one wrapper folder («Қоғамдық қол жетімділік» — public
 * access) whose entries are the thematic items listed in
 * tabigat-documentation/map/MAP_LAYERS.md: sub-folders (groups of layers) and
 * single layers, in that order — the same order the live layer tree shows.
 */
interface Group {
  id: string;
  name: { kk: string; ru: string };
  layerCount: number;
}
function groupsOf(folder: ApiFolder): Group[] {
  let level = folder;
  while ((level.children?.length ?? 0) === 1 && (level.layers?.length ?? 0) === 0) level = level.children![0]!;
  const folders = (level.children ?? [])
    .filter((c) => c.isPublic)
    .sort((a, b) => (a.orderNumber === null || b.orderNumber === null ? 0 : a.orderNumber - b.orderNumber))
    .map((g) => ({ id: g.id, name: { kk: clean(g.nameKk), ru: clean(g.nameRu) }, layerCount: countLayers(g) }))
    // Empty folders exist in the live data (e.g. a 2026 placeholder); the map hides them, so do we.
    .filter((g) => g.layerCount > 0);
  const layers = (level.layers ?? [])
    .filter((l) => l.isPublic)
    .map((l) => ({ id: l.id, name: { kk: clean(l.nameKk), ru: clean(l.nameRu) }, layerCount: 1 }));
  return [...folders, ...layers];
}

try {
  const roots = (await get<ApiFolder[]>('/open-api/folders/root')).filter((f) => f.isPublic);
  const domains = [];
  for (const root of roots.sort((a, b) => (a.orderNumber ?? 0) - (b.orderNumber ?? 0))) {
    const tree = await get<ApiFolder>(`/open-api/folders/${root.id}/tree`);
    domains.push({
      folderId: root.id,
      name: { kk: clean(root.nameKk), ru: clean(root.nameRu) },
      description: { kk: clean(root.descriptionKk), ru: clean(root.descriptionRu) },
      layerCount: countLayers(tree),
      groups: groupsOf(tree),
    });
  }
  await writeFile(
    OUT,
    JSON.stringify({ source: `${API}/open-api`, fetched: new Date().toISOString(), domains }, null, 1) + '\n',
  );
  console.log(`domains snapshot: ${domains.map((d) => `${d.name.kk} (${d.groups.length} groups, ${d.layerCount} layers)`).join('; ')}`);
} catch (error) {
  console.warn(`domains snapshot not refreshed, keeping the previous one: ${(error as Error).message}`);
}
