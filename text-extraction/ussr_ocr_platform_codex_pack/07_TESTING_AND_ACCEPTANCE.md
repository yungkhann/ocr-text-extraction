# 07 — Testing and Acceptance

## Test the actual user path

Use at least one scanned Russian PDF.

The key test is not whether endpoints exist.

The key test is whether the complete review workflow works.

---

## Acceptance checklist

### Upload

- [ ] PDF can be uploaded
- [ ] invalid file type is rejected
- [ ] document record is created
- [ ] original filename is displayed safely

### Processing

- [ ] pages are rendered
- [ ] page images are accessible
- [ ] OCR runs
- [ ] OCR result is persisted
- [ ] confidence is persisted
- [ ] processing failures are visible

### Review

- [ ] page image is visible
- [ ] OCR regions are visible
- [ ] region click links scan and text
- [ ] raw OCR is accessible
- [ ] suggested text is accessible
- [ ] verified text can be saved
- [ ] low-confidence regions can be filtered

### Learning

- [ ] saving a correction creates correction history
- [ ] correction pattern frequency updates
- [ ] same wrong form receives the known correction as a suggestion later
- [ ] raw OCR remains unchanged

### Tables

- [ ] likely table region can be marked/detected
- [ ] table OCR can be reviewed
- [ ] numeric tokens are not blindly autocorrected

### Export

- [ ] TXT export works
- [ ] corrected text is preferred
- [ ] page order is preserved

---

## Backend tests

At minimum add tests for:

```text
correction pattern extraction
numeric protection
case-preserving correction
document upload validation
export text precedence
```

---

## Frontend sanity checks

Verify:

```text
loading
empty
error
processing
ready
```

states.

Check desktop width around:

```text
1440px
```

and one smaller laptop width.

---

## Do not fake features

If a feature is not implemented:

- do not render non-functional buttons;
- do not show made-up OCR accuracy;
- do not show fake model training progress.

Remove or label future features clearly.

---

## README

The final README must include:

```text
What the project does
Architecture
How to run
Environment variables
OCR dependencies
Database setup
Known limitations
Future model-training path
```
