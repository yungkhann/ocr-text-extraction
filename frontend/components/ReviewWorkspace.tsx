"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { KeyboardEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { apiFetch, API_BASE, mediaUrl } from "@/lib/api";
import type { CorrectionHistory, DocumentRecord, OCREvidence, PageRecord, PageSummary, Region } from "@/types";

type Filter = "all" | "review" | "verified" | "tables";
type MobilePanel = "scan" | "text";

function displayText(region: Region): string {
  return region.verified_text ?? region.suggested_text ?? region.raw_ocr;
}

function confidenceLabel(value: number): string {
  if (value >= 0.9) return "Высокая";
  if (value >= 0.75) return "Средняя";
  return "Проверить";
}

export function ReviewWorkspace() {
  const { id } = useParams<{ id: string }>();
  const [document, setDocument] = useState<DocumentRecord | null>(null);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [page, setPage] = useState<PageRecord | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [history, setHistory] = useState<CorrectionHistory[]>([]);
  const [ocrEvidence, setOcrEvidence] = useState<OCREvidence[]>([]);
  const [zoom, setZoom] = useState(1);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("scan");
  const [error, setError] = useState<string | null>(null);
  const regionRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    async function bootstrap() {
      try {
        const [record, pageList] = await Promise.all([
          apiFetch<DocumentRecord>(`/api/documents/${id}`),
          apiFetch<PageSummary[]>(`/api/documents/${id}/pages`),
        ]);
        setDocument(record);
        setPages(pageList);
        if (pageList[0]) {
          const firstPage = await apiFetch<PageRecord>(`/api/pages/${pageList[0].id}`);
          setPage(firstPage);
          setSelectedId(firstPage.regions[0]?.id ?? null);
        }
      } catch (value) {
        setError(value instanceof Error ? value.message : "Не удалось открыть рабочее место");
      }
    }
    void bootstrap();
  }, [id]);

  const selected = useMemo(() => page?.regions.find((region) => region.id === selectedId) ?? null, [page, selectedId]);
  const filtered = useMemo(() => (page?.regions ?? []).filter((region) => {
    if (filter === "review") return region.confidence < 0.75 && region.verified_text === null;
    if (filter === "verified") return region.verified_text !== null;
    if (filter === "tables") return region.region_type === "table";
    return true;
  }), [page, filter]);

  useEffect(() => {
    if (!selected) return;
    setDraft(displayText(selected));
    setEditing(false);
    Promise.all([
      apiFetch<CorrectionHistory[]>(`/api/regions/${selected.id}/history`),
      apiFetch<OCREvidence[]>(`/api/regions/${selected.id}/ocr-evidence`),
    ]).then(([changes, evidence]) => {
      setHistory(changes);
      setOcrEvidence(evidence);
    }).catch(() => {
      setHistory([]);
      setOcrEvidence([]);
    });
  }, [selected]);

  const selectRegion = useCallback((regionId: string, revealText = false) => {
    setSelectedId(regionId);
    if (revealText) setMobilePanel("text");
    window.setTimeout(() => regionRefs.current[regionId]?.scrollIntoView({ behavior: "smooth", block: "center" }), 40);
  }, []);

  async function openPage(nextIndex: number) {
    if (nextIndex < 0 || nextIndex >= pages.length) return;
    try {
      const record = await apiFetch<PageRecord>(`/api/pages/${pages[nextIndex].id}`);
      setPage(record);
      setPageIndex(nextIndex);
      setSelectedId(record.regions[0]?.id ?? null);
      setError(null);
    } catch (value) {
      setError(value instanceof Error ? value.message : "Страница не открылась");
    }
  }

  async function saveVerified(value = draft) {
    if (!selected || saving) return;
    setSaving(true);
    try {
      const updated = await apiFetch<Region>(`/api/regions/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ verified_text: value }),
      });
      setPage((current) => current ? { ...current, regions: current.regions.map((region) => region.id === updated.id ? updated : region) } : current);
      setDraft(value);
      setEditing(false);
      setHistory(await apiFetch<CorrectionHistory[]>(`/api/regions/${selected.id}/history`));
      setDocument((current) => current ? { ...current, verified_regions: current.verified_regions + (selected.verified_text === null ? 1 : 0) } : current);
    } catch (value) {
      setError(value instanceof Error ? value.message : "Исправление не сохранилось");
    } finally {
      setSaving(false);
    }
  }

  async function refreshSuggestion() {
    if (!selected) return;
    try {
      const updated = await apiFetch<Region>(`/api/regions/${selected.id}/suggest`, { method: "POST" });
      setPage((current) => current ? { ...current, regions: current.regions.map((region) => region.id === updated.id ? updated : region) } : current);
      setDraft(displayText(updated));
    } catch (value) {
      setError(value instanceof Error ? value.message : "Подсказка не обновилась");
    }
  }

  const moveSelection = useCallback((direction: 1 | -1) => {
    if (!filtered.length) return;
    const currentIndex = filtered.findIndex((region) => region.id === selectedId);
    const next = Math.min(filtered.length - 1, Math.max(0, currentIndex + direction));
    selectRegion(filtered[next].id);
  }, [filtered, selectedId, selectRegion]);

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(target.tagName)) return;
      if (event.key.toLowerCase() === "j") moveSelection(1);
      if (event.key.toLowerCase() === "k") moveSelection(-1);
      if (event.key === "Escape") setEditing(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [moveSelection]);

  function editorKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void saveVerified();
    }
    if (event.key === "Escape") {
      setDraft(selected ? displayText(selected) : "");
      setEditing(false);
    }
  }

  if (error && !document) return <main className="state-page"><p className="eyebrow">Рабочее место недоступно</p><h1>Не удалось открыть документ</h1><p>{error}</p><Link className="primary-button" href={`/documents/${id}`}>К карточке документа</Link></main>;
  if (!document || !page) return <main className="state-page"><div className="spinner" /><h1>Готовим рабочее место…</h1><p>Загружаем изображения и распознанные фрагменты.</p></main>;

  const verifiedCount = document.verified_regions;
  const progress = document.total_regions ? Math.round((verifiedCount / document.total_regions) * 100) : 0;
  return (
    <main className="review-workspace">
      <header className="review-toolbar">
        <div className="review-identity"><Link href={`/documents/${id}`} aria-label="Вернуться к карточке">←</Link><div><small>{document.id.slice(0, 8).toUpperCase()}</small><strong>{document.filename}</strong></div></div>
        <div className="page-controls" aria-label="Навигация по страницам"><button disabled={pageIndex === 0} onClick={() => void openPage(pageIndex - 1)}>←</button><span>Страница <strong>{page.page_number}</strong> / {pages.length}</span><button disabled={pageIndex === pages.length - 1} onClick={() => void openPage(pageIndex + 1)}>→</button></div>
        <div className="review-progress"><div><span><i style={{ width: `${progress}%` }} /></span><small>{verifiedCount} / {document.total_regions} проверено</small></div><a className="export-button" href={`${API_BASE}/api/documents/${id}/export.txt`}>Экспорт TXT ↓</a></div>
      </header>
      {error && <div className="workspace-error" role="alert">{error}<button onClick={() => setError(null)}>Закрыть</button></div>}
      <div className="mobile-switch" role="tablist"><button role="tab" aria-selected={mobilePanel === "scan"} onClick={() => setMobilePanel("scan")}>Скан</button><button role="tab" aria-selected={mobilePanel === "text"} onClick={() => setMobilePanel("text")}>Текст</button></div>

      <div className="review-columns">
        <section className={`scan-panel ${mobilePanel === "scan" ? "mobile-visible" : ""}`} aria-label="Скан страницы">
          <div className="panel-heading"><div><span className="panel-index">A</span><div><strong>Скан-оригинал</strong><small>{page.width} × {page.height} px</small></div></div><div className="zoom-controls"><button aria-label="Уменьшить" onClick={() => setZoom((value) => Math.max(0.6, value - 0.2))}>−</button><span>{Math.round(zoom * 100)}%</span><button aria-label="Увеличить" onClick={() => setZoom((value) => Math.min(2, value + 0.2))}>+</button></div></div>
          <div className="scan-scroll">
            <div className="page-canvas" style={{ width: `${zoom * 100}%` }}>
              {/* The image keeps exact OCR coordinate proportions; overlays are percentage-based. */}
              <img src={mediaUrl(page.image_url)} alt={`Скан страницы ${page.page_number}`} />
              <div className="region-overlays">
                {page.regions.map((region) => (
                  <button
                    key={region.id}
                    aria-label={`Фрагмент ${region.reading_order + 1}, уверенность ${Math.round(region.confidence * 100)}%`}
                    className={`scan-box ${region.id === selectedId ? "selected" : ""} ${region.confidence < 0.75 && region.verified_text === null ? "uncertain" : ""} ${region.region_type === "table" ? "table-box" : ""}`}
                    style={{ left: `${region.x / page.width * 100}%`, top: `${region.y / page.height * 100}%`, width: `${region.width / page.width * 100}%`, height: `${region.height / page.height * 100}%` }}
                    onClick={() => selectRegion(region.id, true)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`text-panel ${mobilePanel === "text" ? "mobile-visible" : ""}`} aria-label="Расшифровка">
          <div className="panel-heading text-heading"><div><span className="panel-index">B</span><div><strong>Расшифровка</strong><small>{filtered.length} из {page.regions.length} фрагментов</small></div></div><span className="shortcut-note">J / K — навигация</span></div>
          <div className="filter-bar" role="group" aria-label="Фильтр фрагментов">
            {([['all', 'Все'], ['review', 'На проверку'], ['verified', 'Проверено'], ['tables', 'Таблицы']] as [Filter, string][]).map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}{value === "review" && <b>{page.regions.filter((r) => r.confidence < 0.75 && r.verified_text === null).length}</b>}</button>)}
          </div>
          <div className="transcript-list">
            {filtered.length === 0 ? <div className="filter-empty"><strong>Фрагментов нет</strong><p>На этой странице нет записей, подходящих под выбранный фильтр.</p></div> : filtered.map((region) => (
              <button
                ref={(element) => { regionRefs.current[region.id] = element; }}
                key={region.id}
                className={`transcript-row ${region.id === selectedId ? "selected" : ""}`}
                onClick={() => selectRegion(region.id)}
              >
                <span className={`confidence-badge confidence-${region.confidence >= 0.9 ? "high" : region.confidence >= 0.75 ? "mid" : "low"}`}>{Math.round(region.confidence * 100)}<small>%</small></span>
                <span className="transcript-copy"><span><i>{region.region_type === "table" ? "ТАБЛИЦА" : `ФРАГМЕНТ ${String(region.reading_order + 1).padStart(2, "0")}`}</i>{region.verified_text !== null && <em>✓ проверено</em>}</span><strong>{displayText(region) || "Пустой результат OCR"}</strong></span>
              </button>
            ))}
          </div>

          {selected && <aside className="region-inspector" aria-label="Редактор выбранного фрагмента">
            <div className="inspector-header"><div><span className={`confidence-mark confidence-${selected.confidence >= 0.9 ? "high" : selected.confidence >= 0.75 ? "mid" : "low"}`} /><div><small>Оценка проверки</small><strong>{Math.round(selected.confidence * 100)}% · {confidenceLabel(selected.confidence)}</strong></div></div><span>{selected.ocr_engine}</span></div>
            <img className="region-crop" src={`${API_BASE}/api/regions/${selected.id}/crop`} alt={`Увеличенный фрагмент ${selected.reading_order + 1}`} />
            <div className="evidence-grid"><div><label>Неизменённый OCR</label><p>{selected.raw_ocr || "—"}</p></div><div><label>Подсказка памяти</label><p>{selected.suggested_text ?? "Нет подсказки"}</p></div></div>
            {ocrEvidence.length > 1 && <details className="engine-evidence"><summary>Сравнение движков ({ocrEvidence.length})</summary>{ocrEvidence.map((item) => <div key={item.id}><span><b>{item.engine}</b><small>{Math.round(item.confidence * 100)}%{item.similarity !== null && item.engine !== selected.ocr_engine ? ` · сходство ${Math.round(item.similarity * 100)}%` : ""}</small></span><p>{item.raw_ocr || "—"}</p></div>)}</details>}
            <label className="editor-label" htmlFor="verified-editor">Проверенный текст</label>
            <textarea id="verified-editor" value={draft} readOnly={!editing} onChange={(event) => setDraft(event.target.value)} onKeyDown={editorKeyDown} rows={4} />
            <div className="editor-actions">
              {!editing ? <button className="primary-button compact" onClick={() => setEditing(true)}>Редактировать</button> : <button className="primary-button compact" disabled={saving} onClick={() => void saveVerified()}>{saving ? "Сохраняем…" : "Сохранить"}</button>}
              {selected.suggested_text && <button className="secondary-button compact" onClick={() => { setDraft(selected.suggested_text!); setEditing(true); }}>Принять подсказку</button>}
              <button className="text-button" onClick={() => { setDraft(selected.raw_ocr); setEditing(true); }}>Вернуть OCR</button>
              <button className="text-button" onClick={() => void refreshSuggestion()}>Обновить подсказку</button>
            </div>
            {editing && <p className="editor-help">Enter — сохранить · Shift+Enter — новая строка · Esc — отменить</p>}
            {history.length > 0 && <details className="history"><summary>История изменений ({history.length})</summary>{history.map((item) => <div key={item.id}><time>{new Date(item.created_at).toLocaleString("ru")}</time><del>{item.before_text}</del><ins>{item.after_text}</ins></div>)}</details>}
          </aside>}
        </section>
      </div>
    </main>
  );
}
