# 04 — Correction Engine and "Self-Learning"

## Important

The system should feel adaptive without pretending to be an autonomous retraining system.

For this sprint, implement:

```text
correction memory
+
document vocabulary
+
confidence-aware suggestions
```

Do NOT implement automated model training.

---

## Layer 1 — Exact correction memory

If previous verified corrections include:

```text
геологичеекой -> геологической
```

and raw OCR contains:

```text
геологичеекой
```

suggest:

```text
геологической
```

Store usage frequency.

---

## Layer 2 — Case-aware replacement

Try to preserve capitalization.

Examples:

```text
ГЕОЛОГИЧЕЕКОЙ -> ГЕОЛОГИЧЕСКОЙ
Геологичеекой -> Геологической
геологичеекой -> геологической
```

---

## Layer 3 — Domain vocabulary

Create a seed glossary file:

```text
backend/app/data/geology_ru.txt
```

Include a modest list such as:

```text
геологический
геологическая
месторождение
разведка
рудный
Алтай
скважина
образец
порода
минерал
химический
анализ
```

Use it only for suggestions.

Do not automatically overwrite OCR based on fuzzy similarity.

---

## Fuzzy candidates

If OCR confidence is low and token is not numeric:

1. compare to correction memory;
2. compare to domain vocabulary;
3. calculate edit distance;
4. suggest only if the best candidate is clearly better.

Example rule:

```text
distance <= 2
and best candidate margin >= 1
```

Adjust if necessary.

---

## Numeric guard

The correction engine must skip tokens matching patterns such as:

```regex
^\d+([.,]\d+)?$
```

Also protect mixed scientific strings like:

```text
SiO2
Fe2O3
1:50000
M-44-96-A
```

---

## Feedback loop

When reviewer saves:

```text
raw OCR       = wrong form
verified text = correct form
```

the application should update correction memory immediately.

Therefore the next document can benefit from the correction without retraining.

This is the MVP "self-learning" loop.

---

## Difference tracking

Store enough history to display:

```text
RAW
SUGGESTED
VERIFIED
```

Optional compact diff:

```text
геологичеекой
геологической
```

Highlight changed characters/words in review mode.

---

## Metrics

At minimum calculate per document:

```text
total regions
low-confidence regions
verified regions
changed regions
```

Optional:

```text
correction rate =
changed verified regions / verified regions
```

Do not claim CER/WER unless ground truth is available.

---

## Future training hook

Create a helper/export endpoint or script that can produce:

```json
{
  "page_id": "...",
  "region_id": "...",
  "image_path": "...",
  "bbox": [x, y, w, h],
  "raw_ocr": "...",
  "verified_text": "..."
}
```

This dataset can later train/fine-tune a historical OCR model.

This is enough architectural support for future self-training.
