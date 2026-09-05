# 03 — Document Processing Pipeline

## Goal

Turn a scanned PDF into page images and OCR regions.

The target is reliability, not research novelty.

---

## Step 1 — Store original

Save the uploaded PDF using a generated UUID filename.

Example:

```text
storage/originals/{document_uuid}.pdf
```

Do not rely on the original filename for storage.

---

## Step 2 — Render PDF pages

Use PyMuPDF if available.

Render at approximately:

```text
250–300 DPI
```

Store:

```text
storage/pages/{document_uuid}/page_0001.png
```

---

## Step 3 — Preprocess

Create a reusable function:

```python
preprocess_page(image) -> processed_image
```

Recommended sequence:

1. grayscale;
2. mild denoise;
3. contrast enhancement;
4. adaptive threshold only if beneficial;
5. deskew;
6. preserve original page image separately.

Never destroy the only copy of the page.

---

## Step 4 — OCR

Baseline engine:

- Tesseract `rus`, or
- PaddleOCR Russian if easier in the environment.

Extract:

- text;
- bounding boxes;
- confidence;
- reading order.

Prefer line or paragraph regions rather than one region per character.

---

## Step 5 — Region construction

Each OCR region needs:

```text
bbox
raw text
confidence
reading order
type
```

If layout detection is too expensive for the sprint:

- use OCR blocks/paragraph boxes directly;
- mark them as `paragraph`;
- add simple heuristic table detection.

---

## Simple table detection

Tables can be detected using one of:

- OpenCV horizontal/vertical line detection;
- large repeated aligned OCR boxes;
- a library already available in the chosen stack.

For MVP, table detection only needs to identify likely table zones.

Do not spend the entire sprint on perfect cell extraction.

---

## Scientific-data safety

Never use a language model to silently rewrite:

- numbers;
- percentages;
- chemical formulas;
- coordinates;
- years;
- identifiers.

Examples:

```text
0,25
Fe2O3
SiO2
1:50000
1950
```

These must remain tied to the visual evidence.

If uncertain:

```text
mark low confidence
```

instead of inventing a correction.

---

## Step 6 — Apply correction memory

After raw OCR is stored, call:

```python
suggest_corrections(raw_text, document_family)
```

Populate:

```text
suggested_text
```

Do not modify raw OCR.

---

## Step 7 — Processing status

A document becomes:

```text
review_ready
```

after all pages have either:

```text
ready
or failed
```

If a page fails:

- preserve the document;
- show the failed page in UI;
- allow reprocessing.

---

## Background jobs

For a 5-hour MVP, acceptable approaches:

### Simple

FastAPI BackgroundTasks.

### Better if easy

Celery + Redis.

Choose the simpler option unless jobs visibly block the application.
