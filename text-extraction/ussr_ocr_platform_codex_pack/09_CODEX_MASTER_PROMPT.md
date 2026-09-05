# Codex Master Prompt

You are implementing a complete MVP called **USSR Historical Document OCR Platform**.

Read every `.md` file in this folder before making architectural decisions.

## Objective

Build a working platform that accepts scanned Soviet-era Russian PDFs, performs OCR, highlights uncertainty, allows side-by-side human review, stores corrections, and uses verified correction memory to improve future suggestions.

The system must preserve:

```text
raw OCR
suggested text
verified text
```

as separate values.

Never overwrite raw OCR.

## Time constraint

You have roughly **5 hours**.

Optimize aggressively for a complete vertical slice.

Do not over-engineer.

If a feature threatens the core deadline, simplify it.

## Required stack

Frontend:

```text
Next.js
TypeScript
Tailwind CSS
```

Backend:

```text
Python
FastAPI
PostgreSQL
SQLAlchemy
```

OCR / processing:

```text
PyMuPDF
OpenCV/Pillow
Tesseract Russian or PaddleOCR
```

## Design

Before implementing the main frontend, use **skills.sh**.

Find and apply relevant skills for:

```text
frontend design
dashboard/product UI
document review interfaces
accessibility
responsive layouts
forms and states
```

Do not create a generic gradient-heavy AI dashboard.

The main review page should look like a serious document/archival review workstation.

## Core workflow

Implement:

```text
upload PDF
→ save original
→ render pages
→ preprocess
→ OCR
→ store regions + confidence
→ correction-memory suggestions
→ side-by-side review UI
→ save human correction
→ update correction memory
→ export text
```

## Data safety

Never automatically "correct" scientific values such as:

```text
numbers
percentages
chemical formulas
coordinates
scale values
years
document identifiers
```

If uncertain, flag them.

## Self-learning definition for MVP

Do not train a model.

Implement adaptive correction memory:

```text
wrong OCR form
→ verified human form
→ frequency
→ future suggestion
```

This is sufficient for the first version.

Also provide a dataset export shape suitable for later OCR fine-tuning.

## Working style

1. inspect repository;
2. create implementation plan;
3. execute immediately;
4. keep the app runnable;
5. test the actual upload/review/correct/export path;
6. avoid placeholder functionality;
7. update README;
8. report what works and what remains.

## Priority order

```text
P0 upload
P0 processing
P0 OCR persistence
P0 review UI
P0 correction save
P0 correction memory
P0 TXT export

P1 confidence filtering
P1 table-region handling
P1 JSON export

P2 multi-engine OCR
P2 search
P2 advanced analytics
```

Do not spend time on P2 until every P0 works.

## Final verification

Before finishing, manually verify:

```text
1. app starts
2. DB starts
3. PDF upload succeeds
4. OCR creates page regions
5. document opens
6. scan + text appear together
7. correction can be edited/saved
8. correction memory updates
9. later matching OCR receives suggestion
10. TXT export downloads
```

If something fails, fix the core path before adding more features.

Start now.
