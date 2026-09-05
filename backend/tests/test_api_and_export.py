from pathlib import Path

from app.models import Document, OCREvidence, Page, Region
from app.services.exports import export_text


def test_rejects_non_pdf_upload(client):
    response = client.post("/api/documents", files={"file": ("notes.txt", b"not a pdf", "text/plain")})
    assert response.status_code == 415
    assert response.json()["detail"] == "Only PDF documents are supported"


def test_rejects_fake_pdf(client):
    response = client.post("/api/documents", files={"file": ("notes.pdf", b"not a pdf", "application/pdf")})
    assert response.status_code == 422


def test_export_uses_verified_then_suggested_then_raw_in_reading_order(db, tmp_path: Path):
    document = Document(filename="report.pdf", original_path=str(tmp_path / "report.pdf"), status="review_ready", page_count=1)
    db.add(document)
    db.flush()
    page = Page(document_id=document.id, page_number=1, image_path=str(tmp_path / "page.png"), width=100, height=100, status="ready")
    db.add(page)
    db.flush()
    db.add_all([
        Region(page_id=page.id, x=0, y=0, width=10, height=10, reading_order=2, raw_ocr="сырой третий", confidence=.9),
        Region(page_id=page.id, x=0, y=0, width=10, height=10, reading_order=0, raw_ocr="сырой первый", suggested_text="подсказка первая", confidence=.5),
        Region(page_id=page.id, x=0, y=0, width=10, height=10, reading_order=1, raw_ocr="сырой второй", suggested_text="подсказка вторая", verified_text="проверенный второй", confidence=.6),
    ])
    db.commit()
    db.refresh(document)
    text = export_text(document)
    assert text == "--- PAGE 1 ---\n\nподсказка первая\nпроверенный второй\nсырой третий\n"


def test_saving_correction_keeps_raw_and_adds_history_and_memory(client, db, tmp_path: Path):
    document = Document(filename="report.pdf", original_path=str(tmp_path / "report.pdf"), status="review_ready", page_count=1)
    db.add(document); db.flush()
    page = Page(document_id=document.id, page_number=1, image_path=str(tmp_path / "page.png"), width=100, height=100, status="ready")
    db.add(page); db.flush()
    region = Region(page_id=page.id, x=1, y=2, width=10, height=5, reading_order=0, raw_ocr="геологичеекой", confidence=.4)
    db.add(region); db.commit()

    response = client.patch(f"/api/regions/{region.id}", json={"verified_text": "геологической"})
    assert response.status_code == 200
    assert response.json()["raw_ocr"] == "геологичеекой"
    assert response.json()["verified_text"] == "геологической"
    assert len(client.get(f"/api/regions/{region.id}/history").json()) == 1
    patterns = client.get("/api/correction-patterns").json()
    assert patterns[0]["wrong_form"] == "геологичеекой"


def test_engine_comparison_evidence_is_preserved(client, db, tmp_path: Path):
    document = Document(filename="report.pdf", original_path=str(tmp_path / "report.pdf"), status="review_ready", page_count=1)
    db.add(document); db.flush()
    page = Page(document_id=document.id, page_number=1, image_path=str(tmp_path / "page.png"), width=100, height=100, status="ready")
    db.add(page); db.flush()
    region = Region(page_id=page.id, x=1, y=2, width=80, height=12, reading_order=0, raw_ocr="Геологическая карта", confidence=.69, ocr_engine="kraken")
    db.add(region); db.flush()
    db.add_all([
        OCREvidence(region_id=region.id, engine="kraken", raw_ocr="Геологическая карта", confidence=.94, similarity=1.0),
        OCREvidence(region_id=region.id, engine="tesseract", raw_ocr="Геологичесная карта", confidence=.88, similarity=.91),
    ])
    db.commit()

    evidence = client.get(f"/api/regions/{region.id}/ocr-evidence")
    assert evidence.status_code == 200
    assert [item["engine"] for item in evidence.json()] == ["kraken", "tesseract"]
    assert evidence.json()[0]["raw_ocr"] == region.raw_ocr
