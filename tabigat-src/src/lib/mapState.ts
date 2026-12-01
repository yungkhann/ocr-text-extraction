import { isDomainKey, type DomainKey } from '../config/domains.ts';

/**
 * URL-addressable map state (HOMEPAGE_PLAN.md decision D3). The live map keeps
 * all state in memory; the redesign mirrors the parts people link to in the URL
 * so the home page, place captions and shared links can open a specific view.
 *
 *   /map?domain=forest           open with a domain expanded
 *   /map?domain=fire&group=<id>  …and one layer group inside it
 *   /map?region=13               region filter preset and zoom to it
 *   /map?at=43.35,79.08,9        centre (lat, lon) and zoom
 *   /map?layers=<id>,<id>        layers switched on
 *   /map?panel=search            open on the search tab
 */
export interface MapUrlState {
  domain?: DomainKey;
  group?: string;
  region?: number;
  at?: { lat: number; lon: number; zoom: number };
  layers?: string[];
  panel?: 'layers' | 'search';
}

const LAYER_ID = /^[0-9a-f-]{8,64}$/i;

export function parseMapState(search: string): MapUrlState {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const state: MapUrlState = {};

  const domain = params.get('domain');
  if (isDomainKey(domain)) state.domain = domain;

  const group = params.get('group');
  if (group && LAYER_ID.test(group)) state.group = group;

  const region = params.get('region');
  if (region && /^\d{1,4}$/.test(region)) state.region = Number(region);

  const at = params.get('at');
  if (at) {
    const parts = at.split(',').map((p) => Number(p.trim()));
    const [lat, lon, zoom = 9] = parts;
    if (
      parts.length >= 2 &&
      parts.length <= 3 &&
      lat !== undefined &&
      lon !== undefined &&
      Number.isFinite(lat) &&
      Number.isFinite(lon) &&
      Number.isFinite(zoom) &&
      Math.abs(lat) <= 90 &&
      Math.abs(lon) <= 180
    ) {
      state.at = { lat, lon, zoom: Math.min(20, Math.max(2, zoom)) };
    }
  }

  const layers = params.get('layers');
  if (layers) {
    const ids = [...new Set(layers.split(',').map((s) => s.trim()).filter((s) => LAYER_ID.test(s)))];
    if (ids.length) state.layers = ids.slice(0, 50);
  }

  const panel = params.get('panel');
  if (panel === 'layers' || panel === 'search') state.panel = panel;

  return state;
}

export function serializeMapState(state: MapUrlState): string {
  const params = new URLSearchParams();
  if (state.domain) params.set('domain', state.domain);
  if (state.group) params.set('group', state.group);
  if (state.region !== undefined) params.set('region', String(state.region));
  if (state.at) {
    const { lat, lon, zoom } = state.at;
    params.set('at', `${lat.toFixed(4)},${lon.toFixed(4)},${Math.round(zoom * 10) / 10}`);
  }
  if (state.layers?.length) params.set('layers', state.layers.join(','));
  if (state.panel) params.set('panel', state.panel);
  const query = params.toString().replace(/%2C/g, ',');
  return query ? `?${query}` : '';
}

/** Link into the map, e.g. mapHref('/ru/map', { at: { lat, lon, zoom: 9 } }). */
export function mapHref(base: string, state: MapUrlState): string {
  return `${base}${serializeMapState(state)}`;
}
