"use client";

import Link from "next/link";
import { ChangeEvent, DragEvent, useEffect, useRef, useState } from "react";
import { apiFetch, API_BASE } from "@/lib/api";
import type { DocumentRecord } from "@/types";

const statusLabels: Record<string, string> = {
  uploaded: "Загружен",
  processing: "Распознаётся",
  review_ready: "Готов к проверке",
  failed: "Ошибка",
  verified: "Проверен",
};

export function DocumentsDashboard() {
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function loadDocuments(silent = false) {
    if (!silent) setLoading(true);
    try {
      setDocuments(await apiFetch<DocumentRecord[]>("/api/documents"));
      setError(null);
    } catch (value) {
      setError(value instanceof Error ? value.message : "Не удалось связаться с сервером");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadDocuments();
    const timer = window.setInterval(() => void loadDocuments(true), 3000);
    return () => window.clearInterval(timer);
  }, []);

  async function upload(file?: File) {
    if (!file) return;
    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      setError("Выберите PDF-файл.");
      return;
    }
    setUploading(true);
    setError(null);
    const body = new FormData();
    body.append("file", file);
    try {
      const response = await fetch(`${API_BASE}/api/documents`, { method: "POST", body });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.detail ?? "Загрузка не удалась");
      await loadDocuments(true);
    } catch (value) {
      setError(value instanceof Error ? value.message : "Загрузка не удалась");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    void upload(event.dataTransfer.files[0]);
  }

  return (
    <main className="dashboard-shell">
      <section className="dashboard-intro">
        <div>
          <p className="eyebrow">Фонд цифровой расшифровки</p>
          <h1>Документы на проверке</h1>
          <p className="intro-copy">Загрузите сканированный отчёт. Система сохранит оригинал, распознает страницы и выделит фрагменты, требующие внимания.</p>
        </div>
        <div className="ledger-summary" aria-label="Сводка коллекции">
          <div><span>{documents.length}</span><small>документов</small></div>
          <div><span>{documents.reduce((sum, item) => sum + item.page_count, 0)}</span><small>страниц</small></div>
          <div><span>{documents.reduce((sum, item) => sum + item.low_confidence_regions, 0)}</span><small>на проверку</small></div>
        </div>
      </section>

      <section className="intake-section" aria-labelledby="upload-title">
        <div
          className={`upload-bay ${dragging ? "is-dragging" : ""}`}
          onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <div className="upload-icon" aria-hidden="true">PDF</div>
          <div>
            <h2 id="upload-title">Добавить скан</h2>
            <p>PDF до 50 МБ · оригинал останется неизменным</p>
          </div>
          <input
            ref={inputRef}
            className="sr-only"
            type="file"
            accept="application/pdf,.pdf"
            onChange={(event: ChangeEvent<HTMLInputElement>) => void upload(event.target.files?.[0])}
          />
          <button className="primary-button" type="button" disabled={uploading} onClick={() => inputRef.current?.click()}>
            {uploading ? "Загрузка…" : "Выбрать PDF"}
          </button>
        </div>
        {error && <div className="error-banner" role="alert"><strong>Не удалось выполнить действие.</strong><span>{error}</span><button onClick={() => void loadDocuments()}>Повторить</button></div>}
      </section>

      <section className="documents-section" aria-labelledby="documents-title">
        <div className="section-heading"><div><p className="eyebrow">Реестр</p><h2 id="documents-title">Последние поступления</h2></div><span>Обновляется автоматически</span></div>
        {loading ? (
          <div className="loading-ledger"><span /><span /><span /></div>
        ) : documents.length === 0 ? (
          <div className="empty-ledger"><div className="empty-folio" aria-hidden="true">I</div><h3>В реестре пока пусто</h3><p>Первый загруженный PDF появится здесь вместе со статусом обработки.</p></div>
        ) : (
          <div className="document-table-wrap">
            <table className="document-table">
              <thead><tr><th>Документ</th><th>Состояние</th><th>Страницы</th><th>Проверено</th><th>Поступил</th><th><span className="sr-only">Действие</span></th></tr></thead>
              <tbody>
                {documents.map((document) => {
                  const percent = document.total_regions ? Math.round((document.verified_regions / document.total_regions) * 100) : 0;
                  return (
                    <tr key={document.id}>
                      <td data-label="Документ"><Link className="document-name" href={`/documents/${document.id}`}><span className="file-seal">PDF</span><span><strong>{document.filename}</strong><small>{document.id.slice(0, 8).toUpperCase()}</small></span></Link></td>
                      <td data-label="Состояние"><span className={`status status-${document.status}`}><i />{statusLabels[document.status] ?? document.status}</span>{document.status === "processing" && <small className="page-progress">{document.ready_pages} / {document.page_count || "?"} стр.</small>}</td>
                      <td data-label="Страницы">{document.page_count || "—"}</td>
                      <td data-label="Проверено"><div className="progress-cell"><span><i style={{ width: `${percent}%` }} /></span><b>{percent}%</b></div></td>
                      <td data-label="Поступил">{new Intl.DateTimeFormat("ru", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(document.created_at))}</td>
                      <td><Link className="row-action" href={document.status === "review_ready" || document.status === "verified" ? `/documents/${document.id}/review` : `/documents/${document.id}`}>{document.status === "review_ready" ? "Проверить" : "Открыть"}<span aria-hidden="true">→</span></Link></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
