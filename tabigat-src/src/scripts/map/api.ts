/**
 * Typed client for the public Tabigat GIS API and GeoServer — the same
 * endpoints the live map uses (verified 2026-10-06). Nothing here invents
 * backend behaviour; shapes mirror real responses.
 */

export interface ApiNamed {
  nameKk: string | null;
  nameRu: string | null;
}
export interface ApiLayer extends ApiNamed {
  id: string;
  layername: string;
  geometryType: string | null;
  isPublic: boolean;
  url: string;
  layerType: string;
}
export interface ApiFolder extends ApiNamed {
  id: string;
  isPublic: boolean;
  orderNumber: number | null;
  imgUrl: string | null;
  descriptionKk?: string | null;
  descriptionRu?: string | null;
  children?: ApiFolder[];
  layers?: ApiLayer[];
}
export type AttrType = 'DECIMAL' | 'TEXT' | 'BIGINT' | 'TIMESTAMP' | 'DICTIONARY' | string;
export interface ApiAttr extends ApiNamed {
  id: string;
  attrname: string;
  attrtype: AttrType;
  dictionaryCode: string | null;
  shortinfo: boolean;
  fullinfo: boolean;
  orderNumber: number | null;
}
export interface ApiFeatureRow {
  gid: number;
  [attr: string]: unknown;
}
export interface ApiSearchGroup {
  layer: ApiLayer;
  attrs: ApiAttr[];
  features: ApiFeatureRow[];
}
export interface SearchConfig {
  oblastLayer: string;
  raionLayer: string;
  oblasts: { gid: number; nameKk: string | null; nameRu: string | null }[];
  raions: { gid: number; nameKk: string | null; nameRu: string | null; oblastGid: number }[];
}
export type Operator = 'EQUALS' | 'NOT_EQUALS' | 'CONTAINS' | 'GREATER_THAN' | 'LESS_THAN';

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

export function createApi(base: string, geoserver: string) {
  async function getJson<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(`${base}${path}`, {
      ...init,
      headers: { Accept: 'application/json', ...(init?.body ? { 'Content-Type': 'application/json' } : {}) },
    });
    if (!res.ok) throw new ApiError(`${path}: HTTP ${res.status}`, res.status);
    return (await res.json()) as T;
  }

  return {
    rootFolders: () => getJson<ApiFolder[]>('/open-api/folders/root'),
    folderTree: (id: string) => getJson<ApiFolder>(`/open-api/folders/${id}/tree`),
    layerAttrs: (layerId: string) => getJson<ApiAttr[]>(`/open-api-layers/${layerId}/attrs`),

    async searchConfig(): Promise<SearchConfig> {
      const raw = await getJson<{
        configData: {
          oblastLayer: { layer: { layername: string } };
          raionLayer: { layer: { layername: string } };
          oblasts: SearchConfig['oblasts'];
          raions: SearchConfig['raions'];
        };
      }>('/configs/type/GLOBAL_MAP_SEARCH');
      return {
        oblastLayer: raw.configData.oblastLayer.layer.layername,
        raionLayer: raw.configData.raionLayer.layer.layername,
        oblasts: raw.configData.oblasts,
        raions: raw.configData.raions,
      };
    },

    /** Map search («Карта бойынша іздеу»). Slow on the live server (~20 s): pass a signal. */
    searchFeatures(params: { search: string; folderIds: string[]; intersect?: string }, signal: AbortSignal) {
      const q = new URLSearchParams({ search: params.search, folderIds: params.folderIds.join(',') });
      if (params.intersect) q.set('intersectLayerNameWithFeatureGid', params.intersect);
      return getJson<ApiSearchGroup[]>(`/open-api/features/search?${q}`, { signal });
    },

    /** Attribute search («Атрибута бойынша іздеу»). */
    filterFeatures(
      body: { layername: string; attrname: string; operator: Operator; values: unknown[]; intersect?: string },
      signal: AbortSignal,
    ) {
      const payload: Record<string, unknown> = {
        layername: body.layername,
        attrname: body.attrname,
        operator: body.operator,
        values: body.values,
      };
      if (body.intersect) payload.intersectLayerNameWithFeatureGid = body.intersect;
      return getJson<ApiSearchGroup[]>('/open-api/features/filter', {
        method: 'POST',
        body: JSON.stringify(payload),
        signal,
      });
    },

    /** One feature's geometry in EPSG:3857 via WFS, for zoom-to-result and region outlines. */
    async featureGeoJson(layername: string, gid: number | string, signal?: AbortSignal): Promise<unknown> {
      const q = new URLSearchParams({
        service: 'WFS',
        version: '1.0.0',
        request: 'GetFeature',
        typeName: `gis:${layername}`,
        featureID: `${layername}.${gid}`,
        outputFormat: 'application/json',
        srsName: 'EPSG:3857',
      });
      const res = await fetch(`${geoserver}/wfs?${q}`, { signal });
      if (!res.ok) throw new ApiError(`WFS ${layername}.${gid}: HTTP ${res.status}`, res.status);
      return res.json();
    },

    wmsUrl: `${geoserver}/wms`,
    legendUrl: (layername: string) =>
      `${geoserver}/wms?REQUEST=GetLegendGraphic&VERSION=1.0.0&FORMAT=image/png&WIDTH=20&HEIGHT=20&LAYER=gis:${encodeURIComponent(layername)}&LEGEND_OPTIONS=fontName:Arial;fontAntiAliasing:true;fontColor:0x121815;fontSize:11`,
  };
}

export type Api = ReturnType<typeof createApi>;
