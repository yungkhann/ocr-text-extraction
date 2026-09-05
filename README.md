# АрхивOCR — historical Russian document review

Working local-first platform for scanned Soviet-era Russian technical documents. It accepts a PDF, renders and conservatively preprocesses each page, uses Kraken for line layout and OCR, filters obvious non-text, and opens useful regions in a side-by-side human review workstation.

The evidence model keeps three values separate:

1. `raw_ocr` — immutable direct output from the primary engine;
2. `suggested_text` — optional correction-memory suggestion;
3. `verified_text` — human-approved text.

Displayed and exported text follows `verified_text → suggested_text → raw_ocr`. A correction never overwrites `raw_ocr`. When comparison is enabled, Tesseract output is stored separately in `ocr_evidence`; it is never silently substituted for Kraken text.

## OCR pipeline

```text
PDF upload → PyMuPDF page render → grayscale/CLAHE/deskew
           → Kraken line segmentation → Kraken OCR
           → blank/noise/rule/stamp-like/duplicate filter
           → optional Tesseract comparison → review confidence
           → raw OCR + suggestion → human verification → TXT export
```

Kraken is the default engine. The pinned recognition model is **PP-OCRv6 medium multilingual historical**, file `medium.safetensors`, DOI [`10.5281/zenodo.21788410`](https://doi.org/10.5281/zenodo.21788410). It supports Cyrillic/Russian among its multilingual scripts. Kraken's bundled default line segmenter supplies ordered line polygons; the platform maps those polygons to the existing region bounding boxes and keeps each full line as a practical review unit.

Tesseract Russian remains installed as an optional comparator and fallback. If Kraken fails, any fallback is explicit: affected regions say `ocr_engine = "tesseract"`, the processing run becomes `completed_with_fallback`, and the warning appears through the document API. There is no silent substitution.

## Included workflow

- PDF validation and UUID-based local storage
- 275 DPI rendering; stroke-preserving grayscale preprocessing
- Kraken layout/OCR with bounding boxes, reading order, and character confidence
- ruled-table detection requiring a real grid; a table remains one reviewable region
- rejection of blanks, low-ink fragments, borders/rules, consonant garbage strings, and overlapping duplicates
- review scoring based on meaningful text plus OCR confidence, suspicious quality, and engine disagreement
- preserved numbers, years, decimal commas, scales, identifiers, coordinates, and chemical formulas
- scan/text review UI, overlays, crops, zoom, pagination, filters, correction editing, and history
- correction memory (`wrong OCR → verified text`) without model retraining
- mandatory TXT export, evidence-rich JSON export, and verified training-data JSON
- per-run metrics at `GET /api/documents/{id}/processing-metrics`

No authentication, S3, Celery, model training, or unmeasured OCR-accuracy claim is included.

## Architecture

```text
Next.js review UI
       │
       ▼
FastAPI + BackgroundTasks ── PostgreSQL / SQLAlchemy
       │
       ├── local PDF/page/processed/crop/metrics storage
       └── OCREngine
            ├── KrakenEngine (primary)
            └── TesseractEngine (fallback/comparison)
```

## Run with Docker

Requirements: Docker Desktop or Docker Engine with Compose. The first build is large because Kraken installs PyTorch and downloads the pinned model.

```bash
docker compose up --build
```

Open:

- frontend: <http://localhost:3000>
- API docs: <http://localhost:8000/docs>
- engine/model health: <http://localhost:8000/api/health>

PostgreSQL remains in the `postgres_data` Docker volume. Uploaded/generated files remain under `./storage`.

```bash
docker compose down
```

## Local backend setup

Use Python 3.13. Install Tesseract only if comparison/fallback is enabled:

```bash
# macOS
brew install tesseract tesseract-lang

# Debian/Ubuntu
sudo apt-get install tesseract-ocr tesseract-ocr-rus
```

Then install Python dependencies and the Kraken model:

```bash
python3.13 -m venv .venv
.venv/bin/pip install -r backend/requirements.txt
.venv/bin/kraken get 10.5281/zenodo.21788410
```

`kraken get` prints/stores the model under the user data directory. Set `KRAKEN_MODEL_PATH` to that `medium.safetensors` file; if it is omitted or missing, the backend also searches `~/.local/share/htrmopo/**/medium.safetensors`.

Start PostgreSQL using the values in `.env.example`, then:

```bash
cp .env.example .env
cd backend
../.venv/bin/uvicorn app.main:app --reload --port 8000
```

In another terminal:

```bash
cd frontend
npm install
NEXT_PUBLIC_API_URL=http://localhost:8000 npm run dev
```

## OCR configuration

| Variable | Compose value | Purpose |
| --- | --- | --- |
| `OCR_PRIMARY_ENGINE` | `kraken` | `kraken` or `tesseract` |
| `OCR_FALLBACK_ENGINE` | `tesseract` | Used only when the primary fails |
| `OCR_COMPARE_ENGINES` | `true` | Store secondary output and use disagreement as a review signal |
| `KRAKEN_MODEL_PATH` | `/models/medium.safetensors` | Pinned recognition model file |
| `KRAKEN_MODEL_DOI` | `10.5281/zenodo.21788410` | Reproducible model identifier |
| `KRAKEN_DEVICE` | `cpu` | Current default; CPU inference is slower than GPU |
| `OCR_LANGUAGE` | `rus` | Tesseract fallback language |
| `OCR_DPI` | `275` | PDF render DPI |
| `DATABASE_URL` | Compose PostgreSQL URL | SQLAlchemy connection |
| `STORAGE_DIR` | `/data` | Originals/pages/processed/crops/metrics root |
| `MAX_UPLOAD_MB` | `50` | Upload limit |

To run Tesseract only, set `OCR_PRIMARY_ENGINE=tesseract`, `OCR_FALLBACK_ENGINE=tesseract`, and `OCR_COMPARE_ENGINES=false`. To disable comparison but keep emergency fallback, only set `OCR_COMPARE_ENGINES=false`.

## Tests and sample verification

```bash
docker compose build backend
docker run --rm \
  -e DATABASE_URL=sqlite:///./storage/test.db \
  -e STORAGE_DIR=./storage/test-storage \
  aremca-backend python -m pytest -q

cd frontend
npm run build
```

Generate the two-page raster acceptance PDF:

```bash
docker compose exec backend python tests/generate_sample.py /data/russian-archive-scan.pdf
```

Upload it in the UI or call `POST /api/documents`. Reprocess an existing document with `POST /api/documents/{id}/reprocess`; inspect the latest counts at `GET /api/documents/{id}/processing-metrics`.

### Measured 13-page sample run

The repository's `8003_Report with tables.pdf` was reprocessed end to end on CPU. The previous Tesseract database state contained 195 regions and marked 193 for review. The final Kraken run detected 271 grouped candidates, stored 260 meaningful regions, rejected 11 garbage/duplicate regions, and marked 145 for review. Mean direct Kraken confidence was 0.8975; there were zero fallback pages, comparison failures, or page failures. The previous pipeline did not persist a run-level mean confidence, so no before-confidence value is claimed. These are workflow counts, not character-error-rate or OCR-accuracy measurements.

## API highlights

- `POST /api/documents` and `POST /api/documents/{id}/reprocess`
- `GET /api/documents`, `/api/documents/{id}`, and `/api/documents/{id}/pages`
- `GET /api/pages/{id}`
- `PATCH /api/regions/{id}`
- `GET /api/regions/{id}/history`, `/crop`, and `/ocr-evidence`
- `GET /api/documents/{id}/processing-metrics`
- `GET /api/documents/{id}/export.txt` and `/export.json`

## Confidence and safety

Each `ocr_evidence` row keeps the engine's direct mean character/word confidence. The existing region `confidence` field is the review score: Kraken confidence, lowered when plausible text has suspicious script quality or Kraken and Tesseract disagree. Only meaningful regions are stored, so a low score on a rejected border/noise fragment cannot create a review task.

Correction suggestions are non-destructive. The memory engine protects tokens containing digits and patterns resembling years, decimal values, scales, coordinates, alphanumeric identifiers, and chemical formulae. Engine disagreement never automatically replaces Kraken output.

## Known limitations

- The multilingual Kraken model is not fine-tuned on this collection; severely blurred scans can still confuse Cyrillic and Latin glyphs.
- CPU inference is substantially slower and the Docker image is large because Kraken depends on PyTorch.
- The default Kraken segmenter can emit invalid polygons on severely damaged graphics; Kraken skips those records and the garbage filter removes empty output.
- Table review preserves a full ruled area but does not reconstruct cells or export spreadsheets.
- Stamps/signatures are filtered heuristically, not by a dedicated graphic classifier.
- Background work runs in the FastAPI process; local storage/startup schema creation target one internal instance.
- OCR accuracy is not claimed because this repository has no labelled ground-truth corpus.
