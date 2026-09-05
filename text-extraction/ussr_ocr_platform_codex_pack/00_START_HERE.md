# USSR Historical Document OCR Platform — START HERE

## Goal

Build a working MVP of a platform for scanned Soviet-era documents, especially difficult typewritten Russian technical reports.

The platform must:

- accept scanned PDF files;
- render PDF pages as images;
- preprocess low-quality scans;
- run OCR;
- store raw OCR separately from corrected text;
- detect low-confidence text;
- allow users to visually review and correct OCR;
- remember verified corrections;
- use those corrections to improve future suggestions;
- support tables as a separate document region type;
- export verified text;
- expose enough metrics to compare OCR quality over time.

This is a **5-hour Codex build**. Prioritize a complete working MVP over ambitious research features.

---

## Important product principle

This is NOT:

> Upload PDF → call OCR → dump text.

It is:

> Upload → preprocess → OCR → confidence → review → correction memory → better future suggestions.

Do not build automatic model retraining in this sprint.

Implement the architecture so retraining can be added later.

---

## Source document characteristics

The target document class includes:

- scanned Soviet-era PDFs;
- Russian Cyrillic typewritten text;
- faded characters;
- skew;
- stamps;
- signatures;
- handwritten page numbers;
- technical terminology;
- scientific numbers;
- tables.

The example report contains normal text pages plus structured chemical/geological tables.

The system must preserve original values and must not silently "fix" scientific numbers.

---

## Required stack

### Frontend

- Next.js
- TypeScript
- Tailwind CSS
- PDF.js or another browser-compatible PDF renderer
- React Query or native server actions/fetch where appropriate

### Backend

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Pydantic

### Processing

- PyMuPDF or pdf2image for PDF page rendering
- OpenCV / Pillow for preprocessing
- Tesseract or PaddleOCR as the baseline OCR engine
- Russian language support

### Development

Docker Compose is preferred if it can be completed quickly.

---

## Design requirement

Use **skills.sh** for frontend/product design guidance.

Before implementing the main UI, inspect relevant skills from skills.sh and apply them to:

- dashboard layout;
- document review interface;
- information hierarchy;
- responsive behavior;
- tables;
- forms;
- empty states;
- loading states;
- error states;
- accessibility.

Do not produce a generic AI dashboard.

The interface should feel like a serious archival/document-review tool.

---

## Execution order

Follow these files in order:

1. `01_SCOPE_AND_ARCHITECTURE.md`
2. `02_DATABASE_AND_API.md`
3. `03_DOCUMENT_PIPELINE.md`
4. `04_CORRECTION_ENGINE.md`
5. `05_FRONTEND_REVIEW_UI.md`
6. `06_TABLES_AND_EXPORT.md`
7. `07_TESTING_AND_ACCEPTANCE.md`
8. `08_STRETCH_IF_TIME.md`

---

## Definition of done

At the end of the sprint, a user must be able to:

1. open the app;
2. upload a scanned PDF;
3. wait for processing;
4. open a processed document;
5. see the scanned page and recognized text side by side;
6. click/edit uncertain text;
7. save a verified correction;
8. see correction memory influence later suggestions;
9. switch between pages;
10. export reviewed text.

If those ten things work, the MVP is successful.
