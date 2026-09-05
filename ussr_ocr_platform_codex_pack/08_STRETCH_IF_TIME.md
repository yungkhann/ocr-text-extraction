# 08 — Stretch Features Only If Core MVP Works

Do these only after the acceptance checklist passes.

## Priority A

### Region crop preview

When a region is selected, show a magnified crop from the source page.

### Review progress

```text
37 / 122 regions verified
```

### Search

Search recognized text across one document.

---

## Priority B

### Multiple OCR engines

Run two OCR engines and store both outputs.

If they agree:

```text
increase confidence
```

If they differ:

```text
flag for review
```

Do not make this mandatory if dependency installation is painful.

---

## Priority C

### Document profiles

Add:

```text
USSR geological report
USSR administrative report
generic Russian typewritten
```

Correction patterns can be scoped to profile.

---

## Priority D

### Image quality diagnostics

Calculate simple values for:

```text
blur
contrast
skew
```

Display warnings:

```text
Low contrast
Possible skew
Blurred scan
```

---

## Priority E

### Human verification workflow

Region status:

```text
unreviewed
accepted
edited
unreadable
```

---

## Explicitly out of scope

Do not attempt in this sprint:

```text
TrOCR fine-tuning
Donut fine-tuning
custom transformer training
active learning orchestration
continuous deployment of new models
automatic handwritten-text recognition
complex archival metadata standards
```
