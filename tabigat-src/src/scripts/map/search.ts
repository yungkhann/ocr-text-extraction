/**
 * Map search and attribute search — the two modes of today's root map
 * (tabigat-documentation/map/MAP_OVERVIEW.md "Search modes"), with the same
 * fields, validation, operator rules and endpoints as the live forms.
 */
import type { Api, ApiAttr, ApiSearchGroup, Operator, SearchConfig } from './api.ts';
import type { LayerEntry } from './tree.ts';
import { h, icon, humanize, qs } from './dom.ts';
import { localName, isUsableName } from '../../lib/names.ts';
import { domainTextClass } from '../../lib/domainClasses.ts';
import type { DomainKey } from '../../config/domains.ts';
import { buttonClass, progressClass, noticeClass, checkRowClass, checkInputClass } from '../../components/ui/classes.ts';
import type { Locale } from '../../i18n/locales.ts';

type Strings = Record<string, string>;
interface DomainInfo {
  key: string;
  folderId: string;
  name: string;
  colorVar: string;
}

export interface SearchDeps {
  api: Api;
  locale: Locale;
  t: Strings;
  domains: DomainInfo[];
  regionNames: Record<string, string>;
  registry: Map<string, LayerEntry>;
  onResult: (layername: string, gid: number, label: string) => void;
  onRegionChange: (gid: number | null) => void;
}

const OPERATORS: Operator[] = ['EQUALS', 'NOT_EQUALS', 'CONTAINS', 'GREATER_THAN', 'LESS_THAN'];
const NUMERIC = new Set(['DECIMAL', 'BIGINT']);

/** Live rules: CONTAINS only for text; greater/less never for text or dictionary values. */
export function operatorDisabled(op: Operator, attr: ApiAttr | undefined): boolean {
  if (!attr) return false;
  if (op === 'CONTAINS') return attr.attrtype !== 'TEXT';
  if (op === 'GREATER_THAN' || op === 'LESS_THAN') return attr.attrtype === 'TEXT' || !!attr.dictionaryCode;
  return false;
}

/** Live conversion: numbers for numeric/dictionary attributes, ISO dates for timestamps. */
export function convertValue(raw: string, attr: ApiAttr): string | number {
  if (NUMERIC.has(attr.attrtype) || attr.dictionaryCode) return Number(raw.replace(',', '.'));
  if (attr.attrtype === 'TIMESTAMP') return new Date(raw).toISOString();
  return raw;
}

export function initSearch(deps: SearchDeps) {
  const { api, locale, t, domains } = deps;
  const collator = new Intl.Collator(locale);
  const status = qs('[data-search-status]');
  const results = qs('[data-results]');
  const mapForm = qs<HTMLFormElement>('[data-search-form="map"]');
  const attrForm = qs<HTMLFormElement>('[data-search-form="attr"]');
  let config: SearchConfig | null = null;
  let controller: AbortController | null = null;

  // Mode switch (segmented radio).
  for (const radio of document.querySelectorAll<HTMLInputElement>('input[name="search-mode"]')) {
    radio.addEventListener('change', () => {
      mapForm.hidden = radio.value !== 'map';
      attrForm.hidden = radio.value !== 'attr';
      clearResults();
    });
  }

  // ── Domain choices ───────────────────────────────────────────────────
  const checks = qs('[data-domain-checks]', mapForm);
  for (const d of domains) {
    checks.append(
      h(
        'label',
        { class: checkRowClass },
        h('input', { type: 'checkbox', name: 'domains', value: d.folderId, checked: true, class: checkInputClass }),
        icon(`d-${d.key}`, domainTextClass[d.key as DomainKey], 's'),
        d.name,
      ),
    );
  }
  const attrDomain = qs<HTMLSelectElement>('[data-attr-domain]', attrForm);
  attrDomain.append(h('option', { value: '', text: '—' }), ...domains.map((d) => h('option', { value: d.key, text: d.name })));

  // ── Regions and districts (GLOBAL_MAP_SEARCH config) ─────────────────
  const regionSelects = [...document.querySelectorAll<HTMLSelectElement>('[data-region-select]')];
  const districtSelects = [...document.querySelectorAll<HTMLSelectElement>('[data-district-select]')];
  const regionLabel = (gid: number, fallback: { nameKk: string | null; nameRu: string | null }) =>
    deps.regionNames[String(gid)] ?? localName(fallback, locale);

  function fillDistricts(select: HTMLSelectElement, regionGid: number | null) {
    select.replaceChildren(h('option', { value: '', text: regionGid ? t.allDistricts! : t.chooseOblastFirst! }));
    select.disabled = !regionGid || !config;
    if (!regionGid || !config) return;
    const list = config.raions
      .filter((r) => r.oblastGid === regionGid)
      .map((r) => ({ gid: r.gid, name: localName(r, locale) }))
      .filter((r) => isUsableName(r.name))
      .sort((a, b) => collator.compare(a.name, b.name));
    select.append(...list.map((r) => h('option', { value: `${config!.raionLayer}.${r.gid}`, text: r.name })));
  }

  api
    .searchConfig()
    .then((cfg) => {
      config = cfg;
      const regions = cfg.oblasts
        .map((o) => ({ gid: o.gid, name: regionLabel(o.gid, o) }))
        .filter((o) => isUsableName(o.name))
        .sort((a, b) => collator.compare(a.name, b.name));
      for (const select of regionSelects) {
        select.replaceChildren(
          h('option', { value: '', text: t.allRegions! }),
          ...regions.map((r) => h('option', { value: `${cfg.oblastLayer}.${r.gid}`, text: r.name })),
        );
      }
      districtSelects.forEach((s) => fillDistricts(s, null));
      if (pendingRegion !== null) presetRegion(pendingRegion);
    })
    .catch(() => {
      for (const select of regionSelects) select.replaceChildren(h('option', { value: '', text: t.errorLoading! }));
    });

  regionSelects.forEach((select, i) => {
    select.addEventListener('change', () => {
      const gid = select.value ? Number(select.value.split('.').pop()) : null;
      const district = districtSelects[i];
      if (district) fillDistricts(district, gid);
      deps.onRegionChange(gid);
    });
  });

  let pendingRegion: number | null = null;
  function presetRegion(gid: number) {
    if (!config) {
      pendingRegion = gid;
      return;
    }
    pendingRegion = null;
    const value = `${config.oblastLayer}.${gid}`;
    regionSelects.forEach((select, i) => {
      if (![...select.options].some((o) => o.value === value)) return;
      select.value = value;
      const district = districtSelects[i];
      if (district) fillDistricts(district, gid);
    });
  }

  const intersectOf = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return (data.get('district') as string) || (data.get('region') as string) || undefined;
  };

  // ── Status and results ───────────────────────────────────────────────
  function clearResults() {
    controller?.abort();
    controller = null;
    status.replaceChildren();
    results.replaceChildren();
  }
  function showBusy() {
    const cancel = h('button', { type: 'button', class: buttonClass('secondary', 's'), text: t.searchCancel! });
    cancel.addEventListener('click', () => {
      controller?.abort();
      status.replaceChildren();
    });
    status.replaceChildren(h('div', { class: 'grid gap-3' }, h('div', { class: progressClass }), h('p', { text: t.searching! }), h('div', {}, cancel)));
  }
  function showError(message: string) {
    status.replaceChildren(h('p', { class: noticeClass('error') }, icon('alert', '', 's'), message));
  }

  function renderResults(groups: ApiSearchGroup[]) {
    results.replaceChildren();
    const nonEmpty = groups.filter((g) => g.features?.length);
    if (!nonEmpty.length) {
      status.replaceChildren(h('p', { text: t.notFound! }));
      return;
    }
    const total = nonEmpty.reduce((n, g) => n + g.features.length, 0);
    status.replaceChildren(h('p', { text: `${t.results}: ${total}` }));
    for (const group of nonEmpty) {
      const shown = (group.attrs ?? []).filter((a) => a.shortinfo && a.attrname !== 'gid');
      const display = shown.length ? shown : (group.attrs ?? []).filter((a) => a.attrname !== 'gid').slice(0, 3);
      const list = h('ul', { role: 'list' });
      for (const feature of group.features) {
        const raw = display
          .map((a) => feature[a.attrname])
          .filter((v) => v !== null && v !== undefined && String(v).trim() !== '')
          .map((v) => String(v).trim());
        // Lead with a human-readable value (a name), not an ID code.
        const named = raw.findIndex((v) => /\p{L}/u.test(v));
        const values = named > 0 ? [raw[named]!, ...raw.filter((_, i) => i !== named)] : raw;
        const label = values[0] ?? `#${feature.gid}`;
        const button = h(
          'button',
          { type: 'button', class: 'result-item' },
          h('span', {}, label, values.length > 1 ? h('span', { class: 'sub', text: values.slice(1, 3).join(' · ') }) : null),
          icon('arrow-right', '', 's'),
        );
        button.addEventListener('click', () => {
          results.querySelectorAll('[aria-current]').forEach((el) => el.removeAttribute('aria-current'));
          button.setAttribute('aria-current', 'true');
          deps.onResult(group.layer.layername, feature.gid, label);
        });
        list.append(h('li', {}, button));
      }
      results.append(
        h(
          'section',
          { class: 'result-group' },
          h('h3', {}, localName(group.layer, locale), ' ', h('span', { class: 'count', text: `(${group.features.length})` })),
          list,
        ),
      );
    }
  }

  async function run(request: (signal: AbortSignal) => Promise<ApiSearchGroup[]>) {
    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;
    results.replaceChildren();
    showBusy();
    try {
      const data = await request(signal);
      if (!signal.aborted) renderResults(data);
    } catch (error) {
      if ((error as Error).name !== 'AbortError') showError(t.searchError!);
    }
  }

  function setError(form: HTMLFormElement, key: string, on: boolean, field?: HTMLElement | null) {
    const msg = form.querySelector<HTMLElement>(`[data-error-for="${key}"]`);
    if (msg) msg.hidden = !on;
    if (field) field.setAttribute('aria-invalid', String(on));
  }

  // ── Map search ───────────────────────────────────────────────────────
  mapForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(mapForm);
    const query = String(data.get('query') ?? '').trim();
    const folderIds = data.getAll('domains').map(String);
    const queryField = mapForm.querySelector<HTMLInputElement>('[name="query"]');
    setError(mapForm, 'query', !query, queryField);
    setError(mapForm, 'domains', folderIds.length === 0);
    if (!query) return queryField?.focus();
    if (!folderIds.length) return;
    void run((signal) => api.searchFeatures({ search: query, folderIds, intersect: intersectOf(mapForm) }, signal));
  });
  mapForm.addEventListener('reset', () => {
    clearResults();
    setError(mapForm, 'query', false, mapForm.querySelector('[name="query"]'));
    setError(mapForm, 'domains', false);
    setTimeout(() => {
      districtSelects.forEach((s) => fillDistricts(s, null));
      deps.onRegionChange(null);
    });
  });

  // ── Attribute search ─────────────────────────────────────────────────
  const layerSelect = qs<HTMLSelectElement>('[data-attr-layer]', attrForm);
  const attrSelect = qs<HTMLSelectElement>('[data-attr-attribute]', attrForm);
  const opSelect = qs<HTMLSelectElement>('[data-attr-operator]', attrForm);
  const valueInput = qs<HTMLInputElement>('[data-attr-value]', attrForm);
  let attrs: ApiAttr[] = [];

  opSelect.append(...OPERATORS.map((op) => h('option', { value: op, text: t[`equals${op}`] ?? op })));

  function currentAttr(): ApiAttr | undefined {
    return attrs.find((a) => a.id === attrSelect.value);
  }
  function updateOperators() {
    const attr = currentAttr();
    for (const option of opSelect.options) option.disabled = operatorDisabled(option.value as Operator, attr);
    if (opSelect.selectedOptions[0]?.disabled) opSelect.value = 'EQUALS';
    valueInput.type = attr?.attrtype === 'TIMESTAMP' ? 'date' : attr && (NUMERIC.has(attr.attrtype) || attr.dictionaryCode) ? 'number' : 'text';
    if (valueInput.type === 'number') valueInput.step = 'any';
  }

  attrDomain.addEventListener('change', () => {
    layerSelect.replaceChildren(h('option', { value: '', text: '—' }));
    attrSelect.replaceChildren();
    attrSelect.disabled = true;
    attrs = [];
    const entries = [...deps.registry.values()].filter((e) => e.domainKey === attrDomain.value);
    layerSelect.disabled = entries.length === 0;
    const groups = new Map<string, LayerEntry[]>();
    for (const entry of entries) {
      const key = entry.path.slice(1).join(' / ') || entry.path[0] || '';
      groups.set(key, [...(groups.get(key) ?? []), entry]);
    }
    for (const [label, list] of groups) {
      const optgroup = h('optgroup', { label });
      optgroup.append(...list.map((e) => h('option', { value: e.id, text: e.name })));
      layerSelect.append(optgroup);
    }
  });

  layerSelect.addEventListener('change', async () => {
    attrSelect.replaceChildren(h('option', { value: '', text: t.loading! }));
    attrSelect.disabled = true;
    attrs = [];
    const entry = deps.registry.get(layerSelect.value);
    if (!entry) return attrSelect.replaceChildren();
    try {
      attrs = (await api.layerAttrs(entry.id)).filter((a) => a.attrname !== 'gid');
      attrs.sort((a, b) => (a.orderNumber ?? 999) - (b.orderNumber ?? 999));
      attrSelect.replaceChildren(
        h('option', { value: '', text: '—' }),
        ...attrs.map((a) => h('option', { value: a.id, text: humanize(localName(a, locale, a.attrname)) })),
      );
      attrSelect.disabled = false;
    } catch {
      attrSelect.replaceChildren(h('option', { value: '', text: t.errorLoading! }));
    }
    updateOperators();
  });
  attrSelect.addEventListener('change', updateOperators);

  attrForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = deps.registry.get(layerSelect.value);
    const attr = currentAttr();
    const raw = valueInput.value.trim();
    setError(attrForm, 'layer', !entry, layerSelect);
    setError(attrForm, 'attribute', !attr, attrSelect);
    setError(attrForm, 'value', !raw, valueInput);
    if (!entry || !attr || !raw) return;
    void run((signal) =>
      api.filterFeatures(
        {
          layername: entry.layer.layername,
          attrname: attr.attrname,
          operator: opSelect.value as Operator,
          values: [convertValue(raw, attr)],
          intersect: intersectOf(attrForm),
        },
        signal,
      ),
    );
  });
  attrForm.addEventListener('reset', () => {
    clearResults();
    attrs = [];
    setTimeout(() => {
      layerSelect.replaceChildren();
      layerSelect.disabled = true;
      attrSelect.replaceChildren();
      attrSelect.disabled = true;
      districtSelects.forEach((s) => fillDistricts(s, null));
      ['layer', 'attribute', 'value'].forEach((k) => setError(attrForm, k, false));
      deps.onRegionChange(null);
    });
  });

  return { presetRegion };
}
