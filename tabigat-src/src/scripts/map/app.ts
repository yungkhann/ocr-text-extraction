/**
 * Map application (Instrument register). Preserves today's root-map
 * functionality — layer tree across the five domains, map search, attribute
 * search, region/district filters, base layers, zoom, main extent, my
 * location, QazTRF-23 pointer coordinates, feature identify, loading/error
 * states — on OpenLayers, the same renderer the live map uses.
 */
import OLMap from 'ol/Map.js';
import View from 'ol/View.js';
import TileLayer from 'ol/layer/Tile.js';
import ImageLayer from 'ol/layer/Image.js';
import VectorLayer from 'ol/layer/Vector.js';
import VectorSource from 'ol/source/Vector.js';
import OSM from 'ol/source/OSM.js';
import TileWMS from 'ol/source/TileWMS.js';
import ImageArcGISRest from 'ol/source/ImageArcGISRest.js';
import GeoJSON from 'ol/format/GeoJSON.js';
import Feature from 'ol/Feature.js';
import Point from 'ol/geom/Point.js';
import Attribution from 'ol/control/Attribution.js';
import { defaults as defaultInteractions } from 'ol/interaction/defaults.js';
import { fromLonLat, toLonLat, transformExtent } from 'ol/proj.js';
import { Style, Stroke, Fill, Circle as CircleStyle } from 'ol/style.js';
import type { Extent } from 'ol/extent.js';

import { createApi, type ApiAttr, type ApiFolder } from './api.ts';
import { normaliseDomainTree, renderNodes, countLeaves, type LayerEntry } from './tree.ts';
import { initSearch } from './search.ts';
import { h, icon, qs, humanize } from './dom.ts';
import { selectTab as selectTabIn } from '../ui/tabs.ts';
import { buttonClass, progressClass, noticeClass } from '../../components/ui/classes.ts';
import { parseMapState, serializeMapState, type MapUrlState } from '../../lib/mapState.ts';
import { toQazTrf23 } from '../../lib/qaztrf.ts';
import { formatLatLon, formatNumber, countLabel } from '../../lib/format.ts';
import { localName } from '../../lib/names.ts';
import type { Locale } from '../../i18n/locales.ts';

interface ClientConfig {
  locale: Locale;
  api: string;
  geoserver: string;
  strings: Record<string, string>;
  layerCountForms: { kk: string; ru: { one: string; few: string; many: string } };
  domains: { key: string; folderId: string; name: string; colorVar: string }[];
  regionNames: Record<string, string>;
}

/** Kazakhstan, lon/lat. Used for the main extent («Негізгі ауқым»). */
const KZ_EXTENT_LONLAT: Extent = [46.4, 40.5, 87.4, 55.5];
const REGION_LAYER = 'imported_layer_24508'; // official region layer (GLOBAL_MAP_SEARCH oblastLayer)
const QAZAQSTAN_BASE = 'https://arcgis.gharysh.kz/server/rest/services/Bazovye_sloi/Bazovye_sloi/MapServer';

type LayerState = 'loading' | 'ready' | 'error';
interface ActiveLayer {
  entry: LayerEntry;
  ol: TileLayer<TileWMS>;
  state: LayerState;
  pending: number;
  loaded: number;
  failed: number;
}

export function startMap(): void {
  const cfg = JSON.parse(qs('#map-config').textContent ?? '{}') as ClientConfig;
  const { locale, strings: t } = cfg;
  const api = createApi(cfg.api, cfg.geoserver);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dur = (ms: number) => (reduced.matches ? 0 : ms);
  const initial: MapUrlState = parseMapState(location.search);
  const countText = (n: number) => countLabel(n, locale, cfg.layerCountForms);
  let urlTimer = 0; // declared early: syncUrl() can run during setup

  // ── Map ────────────────────────────────────────────────────────────
  const osm = new TileLayer({ source: new OSM(), className: 'base-osm', zIndex: 0, properties: { base: 'osm' } });
  const qazaqstan = new ImageLayer({
    source: new ImageArcGISRest({ url: QAZAQSTAN_BASE, ratio: 1, params: {} }),
    className: 'base-qaz',
    zIndex: 1,
    properties: { base: 'qazaqstan' },
  });

  const gold = '#d9a532';
  const ink = '#121815';
  const highlightSource = new VectorSource();
  const highlight = new VectorLayer({
    source: highlightSource,
    zIndex: 1000,
    style: [
      new Style({ stroke: new Stroke({ color: ink, width: 5 }) }),
      new Style({
        stroke: new Stroke({ color: gold, width: 2.5 }),
        fill: new Fill({ color: 'rgba(217,165,50,0.14)' }),
        image: new CircleStyle({ radius: 7, fill: new Fill({ color: gold }), stroke: new Stroke({ color: ink, width: 2 }) }),
      }),
    ],
  });

  const mapEl = qs('[data-map]');
  const map = new OLMap({
    target: mapEl,
    layers: [osm, qazaqstan, highlight],
    view: new View({ center: fromLonLat([67, 48]), zoom: 4.7, minZoom: 3, maxZoom: 19 }),
    controls: [new Attribution({ collapsible: false })],
    interactions: defaultInteractions({ onFocusOnly: false }),
    keyboardEventTarget: mapEl,
  });
  const view = map.getView();

  /** Padding that keeps fitted content clear of the bottom sheet on small screens. */
  function fitPadding(base = 40): [number, number, number, number] {
    const panelEl = document.getElementById('map-panel');
    const sheet = matchMedia('(max-width: 63.99em)').matches && panelEl ? panelEl.getBoundingClientRect().height : 0;
    return [base + 56, base + 56, base + sheet, base]; // top: basemap button; right: control column
  }
  function fitLonLat(extent: Extent, maxZoom = 12) {
    view.fit(transformExtent(extent, 'EPSG:4326', 'EPSG:3857'), {
      padding: fitPadding(24),
      maxZoom,
      duration: dur(0),
    });
  }
  const mainExtent = () => fitLonLat(KZ_EXTENT_LONLAT, 7);

  if (initial.at) {
    view.setCenter(fromLonLat([initial.at.lon, initial.at.lat]));
    view.setZoom(initial.at.zoom);
  } else {
    mainExtent();
  }

  // ── Toast ──────────────────────────────────────────────────────────
  const toastEl = qs('[data-toast]');
  let toastTimer = 0;
  function toast(message: string) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => (toastEl.hidden = true), 5000);
  }

  // ── Layers: registry, activation, legend, opacity, errors ───────────
  const registry = new Map<string, LayerEntry>();
  const active = new Map<string, ActiveLayer>();
  const activeList = qs('[data-active-list]');
  const activeEmpty = qs('[data-active-empty]');
  const clearBtn = qs<HTMLButtonElement>('[data-clear-layers]');
  const domainColor = (key: string) => cfg.domains.find((d) => d.key === key)?.colorVar ?? '--color-gold';

  function setRowState(id: string, state: LayerState | null) {
    document.querySelectorAll<HTMLElement>(`[data-layer-id="${id}"]`).forEach((row) => {
      if (state) row.dataset.state = state;
      else delete row.dataset.state;
    });
  }

  function activate(id: string, opts: { silentUrl?: boolean } = {}) {
    const entry = registry.get(id);
    if (!entry || active.has(id)) return;
    const source = new TileWMS({
      url: api.wmsUrl,
      params: { LAYERS: `gis:${entry.layer.layername}`, TILED: true, FORMAT: 'image/png', TRANSPARENT: true },
      serverType: 'geoserver',
      transition: dur(150),
    });
    const ol = new TileLayer({ source, zIndex: 10 + active.size, properties: { layerId: id } });
    const record: ActiveLayer = { entry, ol, state: 'loading', pending: 0, loaded: 0, failed: 0 };
    source.on('tileloadstart', () => {
      record.pending++;
      updateState(record);
    });
    source.on('tileloadend', () => {
      record.pending = Math.max(0, record.pending - 1);
      record.loaded++;
      updateState(record);
    });
    source.on('tileloaderror', () => {
      record.pending = Math.max(0, record.pending - 1);
      record.failed++;
      updateState(record);
    });
    active.set(id, record);
    map.addLayer(ol);
    document.querySelectorAll<HTMLInputElement>(`[data-layer-toggle][value="${id}"]`).forEach((c) => (c.checked = true));
    renderActive();
    if (!opts.silentUrl) syncUrl();
  }

  function deactivate(id: string) {
    const record = active.get(id);
    if (!record) return;
    map.removeLayer(record.ol);
    active.delete(id);
    setRowState(id, null);
    document.querySelectorAll<HTMLInputElement>(`[data-layer-toggle][value="${id}"]`).forEach((c) => (c.checked = false));
    renderActive();
    syncUrl();
  }

  function updateState(record: ActiveLayer) {
    const next: LayerState =
      record.pending > 0 ? 'loading' : record.failed > 0 && record.loaded === 0 ? 'error' : 'ready';
    if (next === record.state) return;
    record.state = next;
    setRowState(record.entry.id, next === 'error' ? 'error' : null);
    const item = activeList.querySelector<HTMLElement>(`[data-active-id="${record.entry.id}"]`);
    if (item) renderActiveItemState(item, record);
  }

  function renderActiveItemState(item: HTMLElement, record: ActiveLayer) {
    item.dataset.state = record.state;
    item.querySelector('[data-layer-progress]')?.remove();
    item.querySelector('[data-layer-error]')?.remove();
    if (record.state === 'loading')
      item.append(h('div', { class: `${progressClass} col-span-full`, 'aria-hidden': 'true', 'data-layer-progress': true }));
    if (record.state === 'error') {
      const retry = h('button', { type: 'button', class: 'link-btn', text: t.retry! });
      retry.addEventListener('click', () => {
        record.failed = 0;
        record.loaded = 0;
        record.ol.getSource()?.refresh();
      });
      item.append(
        h('p', { class: `${noticeClass('error')} col-span-full`, role: 'status', 'data-layer-error': true }, icon('alert', '', 's'), t.errorLoading!, retry),
      );
    }
  }

  function renderActive() {
    activeList.replaceChildren();
    activeEmpty.hidden = active.size > 0;
    clearBtn.hidden = active.size === 0;
    // Topmost layer first, like a layer stack.
    for (const record of [...active.values()].reverse()) {
      const { entry } = record;
      const remove = h('button', { type: 'button', class: 'ctl ctl--flat', title: t.navClose }, icon('close', '', 's'), h('span', { class: 'sr-only', text: `${t.navClose}: ${entry.name}` }));
      remove.addEventListener('click', () => deactivate(entry.id));
      const opacityId = `op-${entry.id}`;
      const range = h('input', { type: 'range', id: opacityId, min: 0, max: 100, step: 5, value: Math.round(record.ol.getOpacity() * 100) });
      const out = h('output', { for: opacityId, text: `${Math.round(record.ol.getOpacity() * 100)}` });
      range.addEventListener('input', () => {
        record.ol.setOpacity(Number(range.value) / 100);
        out.textContent = range.value;
      });
      const legend = h('img', { src: api.legendUrl(entry.layer.layername), alt: `${t.legend}: ${entry.name}`, loading: 'lazy', decoding: 'async' });
      legend.addEventListener('error', () => legend.closest('.legend')?.remove());
      const item = h(
        'li',
        { class: 'active-item', 'data-active-id': entry.id, style: `--d:var(${domainColor(entry.domainKey)})` },
        h('span', { class: 'name' }, entry.name, h('span', { class: 'path', text: entry.path.join(' / ') })),
        h('span', { class: 'tools' }, remove),
        h('div', { class: 'legend' }, legend),
        h('label', { class: 'opacity' }, h('span', { text: t.layerOpacity! }), range, out),
      );
      activeList.append(item);
      renderActiveItemState(item, record);
    }
  }
  clearBtn.addEventListener('click', () => [...active.keys()].forEach(deactivate));

  // ── Layer tree ─────────────────────────────────────────────────────
  const treeEl = qs('[data-tree]');
  async function loadTree() {
    try {
      const roots = (await api.rootFolders()).filter((f) => f.isPublic);
      const ordered = cfg.domains
        .map((d) => ({ d, root: roots.find((r) => r.id === d.folderId) }))
        .filter((x): x is { d: (typeof cfg.domains)[number]; root: ApiFolder } => !!x.root);
      const trees = await Promise.allSettled(ordered.map(({ root }) => api.folderTree(root.id)));
      treeEl.replaceChildren();
      ordered.forEach(({ d, root }, i) => {
        const result = trees[i];
        const name = localName(root, locale, d.name);
        const block = h('details', { class: 'domain-block', 'data-domain': d.key, style: `--d:var(${d.colorVar})` });
        if (result?.status !== 'fulfilled') {
          block.append(
            h('summary', {}, icon('chevron-right', 'chev', 's'), icon(`d-${d.key}`, 'd-icon', 'none'), h('span', { text: name })),
            h('p', { class: noticeClass('error') }, icon('alert', '', 's'), t.errorLoading!),
          );
          treeEl.append(block);
          return;
        }
        const nodes = normaliseDomainTree(result.value, d.key, name, locale, registry);
        block.append(
          h('summary', {}, icon('chevron-right', 'chev', 's'), icon(`d-${d.key}`, 'd-icon', 'none'), h('span', { text: name }), h('span', { class: 'count', text: countText(countLeaves(nodes)) })),
          h('div', { class: 'children' }, renderNodes(nodes, countText)),
        );
        if (initial.domain === d.key) block.open = true;
        treeEl.append(block);
      });
      treeEl.removeAttribute('aria-busy');

      // Deep-linked group: open its ancestors and bring it into view.
      if (initial.group) {
        const target = treeEl.querySelector<HTMLDetailsElement>(`[data-folder-id="${initial.group}"]`);
        const row = treeEl.querySelector<HTMLElement>(`[data-layer-id="${initial.group}"]`);
        const el = target ?? row;
        if (el) {
          for (let p: HTMLElement | null = el; p && p !== treeEl; p = p.parentElement) if (p instanceof HTMLDetailsElement) p.open = true;
          el.toggleAttribute('data-target', true);
          requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
        }
      }
      // Layers from the URL.
      (initial.layers ?? []).forEach((id) => activate(id, { silentUrl: true }));
    } catch {
      treeEl.replaceChildren(h('p', { class: noticeClass('error') }, icon('alert', '', 's'), t.errorLoading!));
      const retry = h('button', { type: 'button', class: buttonClass('secondary', 's'), text: t.retry! });
      retry.addEventListener('click', () => {
        treeEl.replaceChildren(h('p', { class: 'status text-ui-s', text: t.loading! }));
        void loadTree();
      });
      treeEl.append(retry);
    }
  }
  treeEl.addEventListener('change', (e) => {
    const input = e.target as HTMLInputElement;
    if (!input.matches('[data-layer-toggle]')) return;
    if (input.checked) activate(input.value);
    else deactivate(input.value);
  });
  void loadTree();

  // ── Base layers («Негізгі қабаттар») ────────────────────────────────
  // The popover itself is a shared disclosure (scripts/ui/disclosure.ts).
  document.querySelectorAll<HTMLInputElement>('[data-basemap]').forEach((input) => {
    input.addEventListener('change', () => (input.value === 'osm' ? osm : qazaqstan).setVisible(input.checked));
  });

  // ── Controls ───────────────────────────────────────────────────────
  document.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const delta = btn.dataset.zoom === 'in' ? 1 : -1;
      view.animate({ zoom: (view.getZoom() ?? 5) + delta, duration: dur(250) });
    }),
  );
  qs('[data-extent]').addEventListener('click', mainExtent);

  const locateBtn = qs<HTMLButtonElement>('[data-locate]');
  locateBtn.addEventListener('click', () => {
    if (!('geolocation' in navigator)) return toast(t.myLocationError!);
    locateBtn.setAttribute('aria-busy', 'true');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        locateBtn.removeAttribute('aria-busy');
        const point = fromLonLat([coords.longitude, coords.latitude]);
        highlightSource.clear();
        highlightSource.addFeature(new Feature(new Point(point)));
        view.animate({ center: point, zoom: Math.max(view.getZoom() ?? 5, 12), duration: dur(600) });
      },
      (error) => {
        locateBtn.removeAttribute('aria-busy');
        toast(error.code === error.TIMEOUT ? t.myLocationTimeout! : t.myLocationError!);
      },
      { timeout: 10_000, enableHighAccuracy: false },
    );
  });

  // ── Pointer coordinates: QazTRF-23 (as on the live map) + WGS84 ────
  const tmEl = qs('[data-coords-tm]');
  const llEl = qs('[data-coords-ll]');
  let frame = 0;
  map.on('pointermove', (e) => {
    if (e.dragging || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const [lon, lat] = toLonLat(e.coordinate) as [number, number];
      const tm = toQazTrf23(lat, lon);
      tmEl.textContent = `${tm.zone} · E ${formatNumber(Math.round(tm.easting), locale)} · N ${formatNumber(Math.round(tm.northing), locale)}`;
      llEl.textContent = formatLatLon(lat, lon, locale, 4);
    });
  });

  // ── Identify (WMS GetFeatureInfo on visible layers) ─────────────────
  const identifyEl = qs('[data-identify]');
  const identifyBody = qs('[data-identify-body]');
  const attrCache = new Map<string, Promise<ApiAttr[]>>();
  const attrsFor = (layerId: string) => {
    if (!attrCache.has(layerId)) attrCache.set(layerId, api.layerAttrs(layerId).catch(() => []));
    return attrCache.get(layerId)!;
  };
  qs('[data-identify-close]').addEventListener('click', () => {
    identifyEl.hidden = true;
    highlightSource.clear();
  });

  map.on('singleclick', async (e) => {
    const visible = [...active.values()].filter((r) => r.ol.getVisible());
    if (!visible.length) return;
    const names = visible.map((r) => `gis:${r.entry.layer.layername}`);
    const probe = new TileWMS({ url: api.wmsUrl, params: { LAYERS: names.join(','), TILED: true }, serverType: 'geoserver' });
    const url = probe.getFeatureInfoUrl(e.coordinate, view.getResolution() ?? 1, 'EPSG:3857', {
      INFO_FORMAT: 'application/json',
      QUERY_LAYERS: names.join(','),
      FEATURE_COUNT: 10,
      BUFFER: 8,
    });
    if (!url) return;
    identifyEl.hidden = false;
    identifyBody.replaceChildren(h('p', { text: t.loading! }));
    try {
      const res = await fetch(url);
      const data = (await res.json()) as { features?: { id?: string; properties?: Record<string, unknown>; geometry?: unknown }[] };
      const features = data.features ?? [];
      highlightSource.clear();
      if (!features.length) {
        identifyBody.replaceChildren(h('p', { text: t.noFeatureHere! }));
        return;
      }
      highlightSource.addFeatures(new GeoJSON().readFeatures({ type: 'FeatureCollection', features }));
      const blocks = await Promise.all(
        features.map(async (f) => {
          const layername = String(f.id ?? '').split('.')[0] ?? '';
          const record = visible.find((r) => r.entry.layer.layername === layername);
          const attrs = record ? await attrsFor(record.entry.id) : [];
          const props = f.properties ?? {};
          const flagged = attrs.filter((a) => a.fullinfo || a.shortinfo);
          const list = (flagged.length ? flagged : attrs).filter((a) => a.attrname !== 'gid');
          const rows = (list.length ? list.map((a) => [humanize(localName(a, locale, a.attrname)), props[a.attrname]] as const) : Object.entries(props))
            .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== '')
            .map(([k, v]) => [h('dt', { text: String(k) }), h('dd', { text: String(v) })]);
          return h('section', {}, h('h3', { text: record?.entry.name ?? layername }), h('dl', {}, rows.flat()));
        }),
      );
      identifyBody.replaceChildren(...blocks);
    } catch {
      identifyBody.replaceChildren(h('p', { class: noticeClass('error') }, icon('alert', '', 's'), t.errorLoading!));
    }
  });

  // ── Region outline (gold = "here") and zoom ────────────────────────
  let regionRequest: AbortController | null = null;
  async function showRegion(gid: number | null) {
    regionRequest?.abort();
    highlightSource.clear();
    if (gid === null) return;
    regionRequest = new AbortController();
    try {
      const geo = await api.featureGeoJson(REGION_LAYER, gid, regionRequest.signal);
      const features = new GeoJSON().readFeatures(geo);
      highlightSource.addFeatures(features);
      const extent = highlightSource.getExtent();
      if (extent && Number.isFinite(extent[0])) view.fit(extent, { padding: fitPadding(48), duration: dur(500), maxZoom: 11 });
    } catch (error) {
      if ((error as Error).name !== 'AbortError') toast(t.errorLoading!);
    }
  }

  // ── Search ─────────────────────────────────────────────────────────
  const search = initSearch({
    api,
    locale,
    t,
    domains: cfg.domains,
    regionNames: cfg.regionNames,
    registry,
    onRegionChange: (gid) => void showRegion(gid),
    onResult: async (layername, gid) => {
      try {
        const geo = await api.featureGeoJson(layername, gid);
        highlightSource.clear();
        highlightSource.addFeatures(new GeoJSON().readFeatures(geo));
        const extent = highlightSource.getExtent();
        if (extent && Number.isFinite(extent[0])) view.fit(extent, { padding: fitPadding(64), duration: dur(600), maxZoom: 14 });
        if (matchMedia('(max-width: 63.99em)').matches) setSheet('peek');
      } catch {
        toast(t.errorLoading!);
      }
    },
  });

  // ── Tabs (roving tabindex, arrow keys) ─────────────────────────────
  const tablist = qs('[data-tabs="map-panel"]');
  const tabs = [...tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const selectTab = (name: string) => selectTabIn(tablist, name);
  tablist.addEventListener('tabs:change', () => syncUrl());
  if (initial.panel === 'search') selectTab('search');
  if (initial.region !== undefined) {
    selectTab('search');
    search.presetRegion(initial.region);
    void showRegion(initial.region);
  }

  // ── Bottom sheet (< 1024 px): tap to toggle, drag to snap ──────────
  const panel = qs('#map-panel');
  const handle = qs<HTMLButtonElement>('[data-sheet-toggle]');
  const SHEETS = ['peek', 'half', 'full'] as const;
  type Sheet = (typeof SHEETS)[number];
  function setSheet(state: Sheet) {
    panel.dataset.sheet = state;
    panel.style.removeProperty('height');
    handle.setAttribute('aria-expanded', String(state !== 'peek'));
    setTimeout(() => map.updateSize(), dur(260));
  }
  let drag: { y: number; h: number; moved: boolean } | null = null;
  handle.addEventListener('pointerdown', (e) => {
    drag = { y: e.clientY, h: panel.getBoundingClientRect().height, moved: false };
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dy = drag.y - e.clientY;
    if (Math.abs(dy) > 4) drag.moved = true;
    if (!drag.moved) return;
    panel.toggleAttribute('data-dragging', true);
    const parent = panel.parentElement?.getBoundingClientRect().height ?? innerHeight;
    panel.style.height = `${Math.min(parent, Math.max(80, drag.h + dy))}px`;
  });
  handle.addEventListener('pointerup', () => {
    if (!drag) return;
    const wasDrag = drag.moved;
    drag = null;
    panel.removeAttribute('data-dragging');
    if (!wasDrag) {
      setSheet(panel.dataset.sheet === 'peek' ? 'half' : 'peek');
      return;
    }
    const parent = panel.parentElement?.getBoundingClientRect().height ?? innerHeight;
    const ratio = panel.getBoundingClientRect().height / parent;
    setSheet(ratio < 0.3 ? 'peek' : ratio < 0.76 ? 'half' : 'full');
  });
  handle.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const i = SHEETS.indexOf((panel.dataset.sheet as Sheet) ?? 'half');
      const next = SHEETS[Math.min(2, Math.max(0, i + (e.key === 'ArrowUp' ? 1 : -1)))];
      if (next) setSheet(next);
    }
  });

  // ── URL state (decision D3) ────────────────────────────────────────
  function syncUrl() {
    clearTimeout(urlTimer);
    urlTimer = window.setTimeout(() => {
      const [lon, lat] = toLonLat(view.getCenter() ?? [0, 0]) as [number, number];
      const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true')?.dataset.tab;
      const state: MapUrlState = {
        at: { lat, lon, zoom: view.getZoom() ?? 5 },
        layers: [...active.keys()],
        panel: selected === 'search' ? 'search' : undefined,
      };
      history.replaceState(null, '', `${location.pathname}${serializeMapState(state)}`);
    }, 250);
  }
  map.on('moveend', syncUrl);

  // Keep the map sized when the panel/layout changes.
  new ResizeObserver(() => map.updateSize()).observe(mapEl);
}
