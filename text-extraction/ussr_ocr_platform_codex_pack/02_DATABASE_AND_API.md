# 02 — Database and API

## PostgreSQL schema

### documents

```text
id UUID PK
filename TEXT
original_path TEXT
status TEXT
page_count INT
language TEXT default 'ru'
document_family TEXT nullable
created_at TIMESTAMP
updated_at TIMESTAMP
```

### pages

```text
id UUID PK
document_id UUID FK
page_number INT
image_path TEXT
width INT
height INT
status TEXT
created_at TIMESTAMP
```

### regions

```text
id UUID PK
page_id UUID FK
region_type TEXT
x INT
y INT
width INT
height INT
reading_order INT
raw_ocr TEXT
suggested_text TEXT nullable
verified_text TEXT nullable
confidence FLOAT
ocr_engine TEXT
created_at TIMESTAMP
updated_at TIMESTAMP
```

### corrections

```text
id UUID PK
region_id UUID FK
before_text TEXT
after_text TEXT
created_at TIMESTAMP
```

### correction_patterns

```text
id UUID PK
wrong_form TEXT
correct_form TEXT
frequency INT
document_family TEXT nullable
last_seen_at TIMESTAMP
```

### processing_runs

```text
id UUID PK
document_id UUID FK
engine TEXT
status TEXT
started_at TIMESTAMP
finished_at TIMESTAMP nullable
error_message TEXT nullable
```

---

## API endpoints

### Upload

`POST /api/documents`

multipart form:

```text
file=<pdf>
```

Return:

```json
{
  "id": "...",
  "status": "processing"
}
```

---

### Documents

`GET /api/documents`

`GET /api/documents/{document_id}`

Response should include:

- metadata;
- processing status;
- page count;
- verification progress.

---

### Pages

`GET /api/documents/{document_id}/pages`

`GET /api/pages/{page_id}`

Page response:

```json
{
  "id": "...",
  "page_number": 4,
  "image_url": "...",
  "regions": []
}
```

---

### Save correction

`PATCH /api/regions/{region_id}`

Body:

```json
{
  "verified_text": "..."
}
```

Behavior:

1. save verified text;
2. insert correction history row;
3. derive correction patterns;
4. update correction frequency;
5. return the updated region.

---

## Correction pattern extraction

When:

```text
before_text = "геологичеекой"
after_text  = "геологической"
```

store:

```text
геологичеекой -> геологической
```

For MVP, exact full-word replacement is enough.

If the before/after strings contain multiple words:

- tokenize;
- use sequence matching;
- store changed token pairs only when unambiguous.

Avoid generating garbage correction rules from large rewrites.

---

### Reprocess/suggest

`POST /api/regions/{region_id}/suggest`

The correction engine should:

1. read raw OCR;
2. check correction memory;
3. generate a suggestion;
4. persist `suggested_text`.

---

### Export

`GET /api/documents/{document_id}/export.txt`

Optional:

`GET /api/documents/{document_id}/export.json`

JSON should include page/region coordinates and all OCR versions.

---

## API quality rules

- meaningful HTTP status codes;
- structured error payloads;
- no giant monolithic endpoint;
- validate PDFs;
- reject unsupported file types;
- cap file size using environment config;
- sanitize filenames;
- never construct storage paths directly from user filenames.
