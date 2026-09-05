# 01 — Scope and Architecture

## MVP scope

Build one coherent vertical slice.

Do not spend the sprint on:

- custom OCR model training;
- distributed workers;
- Kubernetes;
- advanced authentication;
- multi-tenant billing;
- vector databases;
- autonomous retraining;
- elaborate analytics;
- handwriting recognition research.

---

## System architecture

```text
Browser
  |
  v
Next.js frontend
  |
  v
FastAPI backend
  |
  +--> PostgreSQL
  |
  +--> file storage
  |
  +--> PDF renderer
  |
  +--> image preprocessing
  |
  +--> OCR engine
  |
  +--> correction engine
```

---

## Suggested repository structure

```text
/
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── types/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
│   ├── tests/
│   └── requirements.txt
│
├── storage/
│   ├── originals/
│   ├── pages/
│   └── crops/
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## Core entities

```text
Document
  |
  +-- Page
        |
        +-- Region
              |
              +-- OCRResult
              +-- Correction
```

Also:

```text
CorrectionPattern
ProcessingRun
```

---

## Processing states

A document can have:

```text
uploaded
processing
review_ready
failed
verified
```

A page can have:

```text
pending
processing
ready
failed
```

---

## Region types

For MVP:

```text
paragraph
heading
table
stamp
handwriting
unknown
```

It is acceptable for the first implementation to detect only:

```text
text
table
unknown
```

and map these internally.

---

## Important data rule

Never overwrite the raw OCR.

For every region preserve:

```text
raw_ocr
ai_suggestion
verified_text
```

The final displayed text should follow:

```text
verified_text
else ai_suggestion
else raw_ocr
```

But all three must remain accessible.

---

## Confidence

Every region should have a confidence value:

```text
0.0 - 1.0
```

Suggested UI meaning:

```text
>= 0.90 high
0.75 - 0.89 medium
< 0.75 review
```

Do not fake confidence precision if the OCR engine does not provide token-level confidence.

Use the best available signal and document how it is calculated.

---

## Time budget

Suggested:

```text
0:00–0:40  setup + DB + base API
0:40–1:40  upload + PDF rendering + OCR
1:40–2:20  persistence + correction memory
2:20–3:40  review UI
3:40–4:20  export + tables
4:20–5:00  testing + cleanup
```

Do not let setup consume more than 45 minutes.
