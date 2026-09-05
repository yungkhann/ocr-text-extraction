# АрхивOCR — USSR Historical Document OCR Platform

Working MVP for scanned Soviet-era Russian technical documents. It accepts a scanned PDF, renders and preprocesses every page, runs Russian Tesseract OCR, records engine confidence and coordinates, and opens the result in a side-by-side human review workstation.

The data model always keeps these values separate:

1. `raw_ocr` — immutable evidence returned by Tesseract;
2. `suggested_text` — optional deterministic correction-memory/glossary suggestion;
3. `verified_text` — human-approved text.

Displayed/exported text uses `verified_text → suggested_text → raw_ocr`. Saving a correction never overwrites `raw_ocr`.

## Included MVP workflow

- PDF-only upload with content, size, and filename validation
- UUID-based local file storage
- 275 DPI page rendering with PyMuPDF
- grayscale, denoise, contrast enhancement, Otsu thresholding, and conservative deskew with OpenCV
- line-level Russian Tesseract OCR with real engine confidence and bounding boxes
- simple ruled-table detection; each detected table is a full, separately reviewable region
- document/page processing states and visible processing failures
- professional archival review UI with scan overlays, zoom, pagination, filters, mobile tabs, and keyboard navigation
- raw/suggested/verified evidence panes, crop preview, correction editor, and history
- exact and case-aware correction memory plus conservative fuzzy glossary candidates
- guards for numbers, years, percentages, scales, identifiers, coordinates, and chemical-like tokens
- TXT export (mandatory), JSON export, and verified training-data JSON hook
- document metrics: total, low-confidence, verified, and changed regions

No custom model training, authentication, S3, Celery, or claims about OCR accuracy are included. “Self-learning” means correction memory only.

## Architecture

```text
Browser / Next.js 16 + TypeScript + Tailwind
                  |
                  v
        FastAPI + BackgroundTasks
          |                    |
          v                    v
 PostgreSQL / SQLAlchemy   local storage
                           | PDF originals
                           | rendered pages
                           | processed images
                           + region crops
                                  |
                      PyMuPDF + OpenCV + Tesseract rus
```

The backend is deliberately synchronous and local-first for the MVP. SQLAlchemy models work with PostgreSQL in Docker; SQLite is used only by the isolated unit test configuration.

## Quick start (recommended)

Requirements: Docker Desktop / Docker Engine with Compose.

```bash
docker compose up --build
```

Open:

- frontend: <http://localhost:3000>
- API documentation: <http://localhost:8000/docs>
- health check: <http://localhost:8000/api/health>

PostgreSQL data is kept in the `postgres_data` Docker volume. Uploaded and generated files are kept under `./storage`.

Stop the services without deleting data:

```bash
docker compose down
```

## Local development without Docker

Use Python 3.13 (the Docker runtime) and Node.js 22+.

Install Tesseract and Russian language data first:

```bash
# macOS (Homebrew)
brew install tesseract tesseract-lang

# Debian / Ubuntu
sudo apt-get install tesseract-ocr tesseract-ocr-rus
```

Confirm `rus` is listed:

```bash
tesseract --list-langs
```

Start PostgreSQL, create a database/user matching `.env.example`, then:

```bash
cp .env.example .env
python3.13 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt
cd backend
../.venv/bin/uvicorn app.main:app --reload --port 8000
```

In another terminal:

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

## Environment variables

| Variable | Default / Compose value | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL URL in Compose | SQLAlchemy connection URL |
| `STORAGE_DIR` | `/data` in Compose | Originals/pages/processed/crops root |
| `FRONTEND_ORIGIN` | `http://localhost:3000` | CORS origin |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8000` | Browser-visible API URL |
| `OCR_LANGUAGE` | `rus` | Tesseract language |
| `OCR_DPI` | `275` | PDF render DPI |
| `MAX_UPLOAD_MB` | `50` | Upload cap |

Tables are created on backend startup for this MVP. Alembic migrations are the next step before production schema evolution.

## Tests and verification

Backend unit/integration tests run in the same image that contains Russian Tesseract:

```bash
docker compose build backend
docker run --rm \
  -e DATABASE_URL=sqlite:///./storage/test.db \
  -e STORAGE_DIR=./storage/test-storage \
  aremca-backend python -m pytest -q
```

Frontend production check:

```bash
cd frontend
npm run build
```

Generate the raster-only two-page Russian acceptance PDF while Compose is running:

```bash
docker compose exec backend python tests/generate_sample.py /data/russian-archive-scan.pdf
```

Upload `storage/russian-archive-scan.pdf` through the UI. The sample includes prose, a deliberate word error for correction-memory testing, scientific values, identifiers, a faint line, and a ruled chemical table.

## API highlights

- `POST /api/documents`
- `GET /api/documents` and `GET /api/documents/{id}`
- `GET /api/documents/{id}/pages` and `GET /api/pages/{id}`
- `PATCH /api/regions/{id}`
- `POST /api/regions/{id}/suggest`
- `GET /api/regions/{id}/history` and `/crop`
- `GET /api/documents/{id}/export.txt`
- `GET /api/documents/{id}/export.json`
- `GET /api/documents/{id}/training-data.json`

## Confidence and safety

Region confidence is the arithmetic mean of non-negative Tesseract word confidences for the line, normalized to `0.0–1.0` and rounded to four decimal places. The UI groups it as high (`>= 0.90`), medium (`0.75–0.89`), and review (`< 0.75`). This is an OCR-engine signal, not a calibrated accuracy claim.

Suggestions are non-destructive. Tokens containing digits and patterns resembling decimal values, percentages, scales, coordinates, alphanumeric identifiers, and chemical formulas are excluded from correction. Table regions still show low confidence and remain manually editable.

## Known limitations

- Tesseract is the only OCR engine and historical/typewritten scans may need substantial human review.
- Table detection finds ruled zones but does not reconstruct cells or export a spreadsheet.
- Handwriting, stamps, and signatures are not separately recognized.
- Background work runs in the FastAPI process; deployments needing durability should add a queue.
- Local filesystem storage and startup-time schema creation are intended for a single internal instance.
- No OCR accuracy metric is shown because no labelled ground-truth corpus is bundled.

## Future model-training path

`GET /api/documents/{id}/training-data.json` exports verified region coordinates, source image paths, raw OCR, and verified text. That dataset is the integration point for future historical-OCR training or evaluation. Model retraining is intentionally outside this MVP.
