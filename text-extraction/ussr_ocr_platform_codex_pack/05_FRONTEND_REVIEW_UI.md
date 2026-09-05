# 05 — Frontend and Review UI

## Mandatory design step

Use **skills.sh** before implementing the main interface.

Select relevant design/frontend skills and follow them.

Focus on:

- dense professional interfaces;
- side-by-side document review;
- accessibility;
- responsive layouts;
- keyboard-friendly editing;
- good loading/error states.

Avoid:

- giant gradients;
- glassmorphism everywhere;
- meaningless cards;
- "AI magic" visual clichés;
- excessive animation.

---

## Main routes

```text
/
 /documents
 /documents/[id]
 /documents/[id]/review
```

---

## Documents page

Show:

```text
Document name
Status
Pages
Review progress
Created date
Open button
```

Top action:

```text
Upload document
```

Upload area supports PDF only.

---

## Processing screen

After upload:

```text
Processing document...
Page 4 / 13
```

If backend does not provide detailed progress, show:

```text
Uploaded
Processing
Ready for review
```

Poll status every few seconds.

---

## Review screen

Desktop layout:

```text
┌───────────────────────────────────────────────────────────────┐
│ Document | page controls | progress | export                 │
├──────────────────────────────┬────────────────────────────────┤
│                              │                                │
│       PAGE IMAGE             │      TRANSCRIPTION             │
│                              │                                │
│       selectable boxes       │      editable regions          │
│                              │                                │
│                              │                                │
└──────────────────────────────┴────────────────────────────────┘
```

---

## Page image panel

Requirements:

- fit-to-width;
- zoom in/out;
- scroll;
- overlay OCR bounding boxes;
- clicking a box selects the corresponding text region;
- selected box is visually distinct;
- low-confidence boxes are visually noticeable but not obnoxious.

---

## Text panel

Each region should show:

```text
confidence
region type
display text
```

On selection show:

```text
Raw OCR
Suggested
Verified
```

Actions:

```text
Accept suggestion
Edit
Save
Reset to raw
```

---

## Uncertain queue

Add a filter:

```text
All
Needs review
Verified
Tables
```

"Needs review" means:

```text
confidence < threshold
and verified_text is null
```

This is a high-value feature.

---

## Keyboard support

At minimum:

```text
Enter   save
Esc     cancel edit
J / K   next/previous uncertain region
```

Only implement if it does not destabilize the core UI.

---

## Mobile

Do not attempt a perfect two-column review UI on mobile.

Use tabs:

```text
[ Scan ] [ Text ]
```

The platform is primarily desktop-oriented.

---

## Empty and error states

Need proper states for:

```text
no documents
upload failure
OCR failure
failed page
empty OCR result
backend offline
```

---

## Visual tone

Think:

```text
archival research workstation
+
modern document review tool
```

not:

```text
generic SaaS analytics dashboard
```
