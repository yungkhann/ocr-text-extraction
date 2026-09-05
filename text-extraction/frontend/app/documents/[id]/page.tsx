"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { DocumentRecord, PageSummary } from "@/types";

export default function DocumentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [document, setDocument] = useState<DocumentRecord | null>(null);
  const [pages, setPages] = useState<PageSummary[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [record, pageList] = await Promise.all([
          apiFetch<DocumentRecord>(`/api/documents/${id}`),
          apiFetch<PageSummary[]>(`/api/documents/${id}/pages`),
        ]);
        if (active) { setDocument(record); setPages(pageList); setError(null); }
      } catch (value) {
        if (active) setError(value instanceof Error ? value.message : "Не удалось открыть документ");
      }
    }
    void load();
    const timer = window.setInterval(() => void load(), 2500);
    return () => { active = false; window.clearInterval(timer); };
  }, [id]);

  async function reprocess() {
    try {
      await apiFetch(`/api/documents/${id}/reprocess`, { method: "POST" });
    } catch (value) {
      setError(value instanceof Error ? value.message : "Не удалось запустить обработку");
    }
  }

  if (error && !document) return <main className="state-page"><p className="eyebrow">Ошибка доступа</p><h1>Документ не открылся</h1><p>{error}</p><Link className="primary-button" href="/documents">Вернуться к реестру</Link></main>;
  if (!document) return <main className="state-page"><div className="spinner" /><h1>Читаем карточку документа…</h1></main>;

  const ready = document.status === "review_ready" || document.status === "verified";
  return (
    <main className="document-shell">
      <nav className="breadcrumbs"><Link href="/documents">Документы</Link><span>/</span><span>{document.filename}</span></nav>
      <section className="document-card-header">
        <div><p className="eyebrow">Карточка {document.id.slice(0, 8).toUpperCase()}</p><h1>{document.filename}</h1><p>Русский язык · {document.page_count || "—"} стр. · загружен {new Date(document.created_at).toLocaleString("ru")}</p></div>
        {ready && <Link className="primary-button" href={`/documents/${id}/review`}>Открыть проверку →</Link>}
      </section>

      {document.status === "processing" && <section className="processing-panel"><div className="processing-glyph"><span>{document.ready_pages}</span><small>из {document.page_count || "?"}</small></div><div><p className="eyebrow">Конвейер распознавания</p><h2>Обрабатываем страницы</h2><p>Рендеринг, очистка изображения и русскоязычный OCR выполняются в фоне. Эту страницу можно закрыть.</p><div className="indeterminate-bar"><i /></div></div></section>}
      {document.status === "failed" && <section className="error-panel"><p className="eyebrow">Обработка остановлена</p><h2>OCR не завершён</h2><p>{document.last_error ?? "Сервер сообщил об ошибке обработки."}</p><button className="secondary-button" onClick={() => void reprocess()}>Запустить снова</button></section>}
      {ready && <section className="ready-panel"><div><span className="ready-check">✓</span><div><p className="eyebrow">Материал подготовлен</p><h2>Можно начинать сверку</h2></div></div><dl><div><dt>Фрагментов</dt><dd>{document.total_regions}</dd></div><div><dt>Низкая уверенность</dt><dd>{document.low_confidence_regions}</dd></div><div><dt>Проверено</dt><dd>{document.verified_regions}</dd></div></dl></section>}
      {ready && document.last_error && <section className="error-panel"><p className="eyebrow">Частичная обработка</p><h2>Некоторые страницы не распознаны</h2><p>{document.last_error}</p><button className="secondary-button" onClick={() => void reprocess()}>Повторить обработку</button></section>}

      <section className="page-register"><div className="section-heading"><div><p className="eyebrow">Опись</p><h2>Страницы</h2></div></div>{pages.length === 0 ? <p className="muted">Страницы появятся после рендеринга PDF.</p> : <ol>{pages.map((page) => <li key={page.id}><span className="folio-number">{String(page.page_number).padStart(3, "0")}</span><div><strong>Страница {page.page_number}</strong><small>{page.width} × {page.height} px</small></div><span className={`page-state page-state-${page.status}`}>{page.status === "ready" ? `${page.region_count} фрагм.` : page.status}</span>{page.low_confidence_count > 0 && <span className="review-count">{page.low_confidence_count} проверить</span>}</li>)}</ol>}</section>
    </main>
  );
}
