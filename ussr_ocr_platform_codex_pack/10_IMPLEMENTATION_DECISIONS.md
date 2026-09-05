# 10 — Fast Implementation Decisions

Use this file when a decision is slowing you down.

## Authentication

Skip authentication for MVP.

Assume single-user local/internal deployment.

---

## Storage

Use local filesystem storage.

Do not add S3 unless trivial.

Paths should be configurable.

---

## Queue

Use FastAPI BackgroundTasks first.

Only add Redis/Celery if necessary.

---

## OCR

Start with one OCR engine.

Do not waste an hour making two engines compile.

---

## Layout

Use OCR-provided blocks/lines.

Do not train a layout detector.

Simple table-region heuristics are enough.

---

## AI / LLM

An LLM is optional.

The MVP correction engine can be:

```text
exact correction memory
+ fuzzy correction
+ vocabulary
```

This keeps the project deterministic and cheap.

If an LLM is added, it must never silently alter numerical/scientific tokens.

---

## Database migrations

Use Alembic if fast.

Otherwise create a minimal initialization script and document migration TODO.

---

## Frontend state

Prefer simple fetch/query abstractions over a huge global state store.

---

## Styling

Use Tailwind and accessible components.

Use skills.sh for design direction.

Avoid spending the sprint building a design system from scratch.

---

## Tables

Detection is more important than perfect extraction.

A table can initially be one reviewable region.

---

## Confidence

Use OCR-provided confidence if available.

Do not invent "AI confidence."

---

## Export

TXT first.

JSON second.

Everything else later.

---

## Completion rule

A boring but working full workflow beats an impressive half-built architecture.
