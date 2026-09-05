import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "АрхивOCR — проверка исторических документов",
  description: "Рабочее место для распознавания и проверки архивных документов",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        <header className="app-header">
          <Link className="brand" href="/documents" aria-label="АрхивOCR — документы">
            <span className="brand-mark" aria-hidden="true">АО</span>
            <span><strong>АрхивOCR</strong><small>Лаборатория расшифровки</small></span>
          </Link>
          <div className="header-meta"><span className="signal-dot" />Локальная рабочая станция</div>
        </header>
        {children}
      </body>
    </html>
  );
}

