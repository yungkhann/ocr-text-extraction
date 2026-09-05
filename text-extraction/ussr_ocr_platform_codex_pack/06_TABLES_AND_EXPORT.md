# 06 — Tables and Export

## Table handling

The target PDFs may contain scientific tables.

For this MVP:

1. identify likely table regions;
2. preserve them as region type `table`;
3. OCR them separately where possible;
4. show the original table crop beside extracted text;
5. allow manual correction.

---

## Do not over-correct tables

Numbers and formulas must not be language-model corrected automatically.

Examples:

```text
76,40
0,26
Fe2O3
SiO2
MnO
CaO
```

A wrong numeric value is worse than an unresolved value.

When confidence is low, preserve the OCR and flag it.

---

## Optional table structure

If easy, represent table content as:

```json
{
  "rows": [
    {
      "cells": [
        {
          "text": "SiO2",
          "confidence": 0.94
        },
        {
          "text": "76,40",
          "confidence": 0.87
        }
      ]
    }
  ]
}
```

Do not block the MVP if reliable cell extraction takes too long.

---

## Export TXT

Export by:

1. page order;
2. reading order;
3. use verified text when present;
4. otherwise suggested text;
5. otherwise raw OCR.

Add page separators:

```text
--- PAGE 1 ---

...

--- PAGE 2 ---
```

---

## Export JSON

Recommended schema:

```json
{
  "document": {
    "id": "...",
    "filename": "..."
  },
  "pages": [
    {
      "page_number": 1,
      "regions": [
        {
          "bbox": [0, 0, 100, 40],
          "type": "paragraph",
          "confidence": 0.84,
          "raw_ocr": "...",
          "suggested_text": "...",
          "verified_text": "..."
        }
      ]
    }
  ]
}
```

---

## Future exports

Do not implement unless core MVP is done:

- DOCX;
- searchable PDF text layer;
- XLSX;
- TEI XML;
- ALTO XML.

Leave TODOs/documentation only.
