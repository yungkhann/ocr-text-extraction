import json
import re
from pathlib import Path

from fastapi import APIRouter, BackgroundTasks, Depends, File, HTTPException, UploadFile, status
from fastapi.responses import FileResponse, PlainTextResponse
from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.core.config import settings
from app.db.session import get_db
from app.models import Correction, CorrectionPattern, Document, OCREvidence, Page, ProcessingRun, Region
from app.schemas.api import (
    CorrectionHistoryOut,
    DocumentOut,
    MessageOut,
    OCREvidenceOut,
    PageOut,
    PageSummary,
    RegionOut,
    RegionUpdate,
    UploadOut,
)
from app.services.corrections import remember_correction, suggest_corrections
from app.services.exports import export_json as build_json_export
from app.services.exports import export_text as build_text_export
from app.services.exports import export_training_data as build_training_export
from app.services.exports import get_document_with_content
from app.services.processing import crop_region, process_document
from app.services.ocr_engines import resolve_kraken_model_path


router = APIRouter(prefix="/api")


def _safe_filename(value: str | None) -> str:
    name = (value or "document.pdf").replace("\\", "/").rsplit("/", 1)[-1]
    name = re.sub(r"[\x00-\x1f\x7f]", "", name).strip()
    return name[:255] or "document.pdf"


def _media_url(path: str) -> str:
    try:
        relative = Path(path).resolve().relative_to(settings.storage_dir.resolve())
    except ValueError as exc:
        raise HTTPException(status_code=500, detail="Stored page path is invalid") from exc
    return f"/media/{relative.as_posix()}"


def _document_out(db: Session, document: Document) -> DocumentOut:
    total_regions = db.scalar(select(func.count(Region.id)).join(Page).where(Page.document_id == document.id)) or 0
    low_confidence = db.scalar(
        select(func.count(Region.id)).join(Page).where(Page.document_id == document.id, Region.confidence < settings.low_confidence_threshold)
    ) or 0
    verified = db.scalar(
        select(func.count(Region.id)).join(Page).where(Page.document_id == document.id, Region.verified_text.is_not(None))
    ) or 0
    changed = db.scalar(
        select(func.count(Region.id)).join(Page).where(
            Page.document_id == document.id,
            Region.verified_text.is_not(None),
            Region.verified_text != Region.raw_ocr,
        )
    ) or 0
    ready_pages = db.scalar(select(func.count(Page.id)).where(Page.document_id == document.id, Page.status == "ready")) or 0
    last_run = db.scalar(
        select(ProcessingRun).where(ProcessingRun.document_id == document.id).order_by(ProcessingRun.started_at.desc()).limit(1)
    )
    return DocumentOut(
        id=document.id,
        filename=document.filename,
        status=document.status,
        page_count=document.page_count,
        language=document.language,
        document_family=document.document_family,
        created_at=document.created_at,
        updated_at=document.updated_at,
        total_regions=total_regions,
        low_confidence_regions=low_confidence,
        verified_regions=verified,
        changed_regions=changed,
        ready_pages=ready_pages,
        last_error=last_run.error_message if last_run else None,
    )


def _page_summary(db: Session, page: Page) -> PageSummary:
    region_count = db.scalar(select(func.count(Region.id)).where(Region.page_id == page.id)) or 0
    low_count = db.scalar(
        select(func.count(Region.id)).where(Region.page_id == page.id, Region.confidence < settings.low_confidence_threshold)
    ) or 0
    return PageSummary(
        id=page.id,
        page_number=page.page_number,
        width=page.width,
        height=page.height,
        status=page.status,
        image_url=_media_url(page.image_path),
        region_count=region_count,
        low_confidence_count=low_count,
    )


@router.get("/health")
def health(db: Session = Depends(get_db)):
    db.execute(select(1))
    model_path = None
    model_ready = None
    if settings.ocr_primary_engine.casefold() == "kraken":
        try:
            model_path = str(resolve_kraken_model_path())
            model_ready = True
        except RuntimeError:
            model_ready = False
    return {
        "status": "ok",
        "ocr_language": settings.ocr_language,
        "ocr_primary_engine": settings.ocr_primary_engine,
        "ocr_fallback_engine": settings.ocr_fallback_engine,
        "ocr_compare_engines": settings.ocr_compare_engines,
        "kraken_model_ready": model_ready,
        "kraken_model_path": model_path,
    }


@router.post("/documents", response_model=UploadOut, status_code=status.HTTP_202_ACCEPTED)
def upload_document(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    filename = _safe_filename(file.filename)
    if file.content_type not in {"application/pdf", "application/x-pdf", "application/octet-stream"} or not filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=415, detail="Only PDF documents are supported")
    contents = file.file.read(settings.max_upload_mb * 1024 * 1024 + 1)
    if len(contents) > settings.max_upload_mb * 1024 * 1024:
        raise HTTPException(status_code=413, detail=f"PDF exceeds the {settings.max_upload_mb} MB upload limit")
    if not contents.startswith(b"%PDF"):
        raise HTTPException(status_code=422, detail="The uploaded file is not a valid PDF")

    document = Document(filename=filename, original_path="", status="uploaded")
    db.add(document)
    db.flush()
    destination = settings.storage_dir / "originals" / f"{document.id}.pdf"
    destination.write_bytes(contents)
    document.original_path = str(destination)
    document.status = "processing"
    db.commit()
    db.refresh(document)
    background_tasks.add_task(process_document, document.id)
    return UploadOut(id=document.id, status=document.status)


@router.get("/documents", response_model=list[DocumentOut])
def list_documents(db: Session = Depends(get_db)):
    documents = db.scalars(select(Document).order_by(Document.created_at.desc())).all()
    return [_document_out(db, document) for document in documents]


@router.get("/documents/{document_id}", response_model=DocumentOut)
def get_document(document_id: str, db: Session = Depends(get_db)):
    document = db.get(Document, document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return _document_out(db, document)


@router.get("/documents/{document_id}/pages", response_model=list[PageSummary])
def list_pages(document_id: str, db: Session = Depends(get_db)):
    if not db.get(Document, document_id):
        raise HTTPException(status_code=404, detail="Document not found")
    pages = db.scalars(select(Page).where(Page.document_id == document_id).order_by(Page.page_number)).all()
    return [_page_summary(db, page) for page in pages]


@router.get("/pages/{page_id}", response_model=PageOut)
def get_page(page_id: str, db: Session = Depends(get_db)):
    page = db.scalar(select(Page).options(selectinload(Page.regions)).where(Page.id == page_id))
    if not page:
        raise HTTPException(status_code=404, detail="Page not found")
    summary = _page_summary(db, page)
    return PageOut(**summary.model_dump(), regions=sorted(page.regions, key=lambda region: region.reading_order))


@router.post("/documents/{document_id}/reprocess", response_model=MessageOut, status_code=202)
def reprocess_document(document_id: str, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    document = db.get(Document, document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    document.status = "processing"
    db.commit()
    background_tasks.add_task(process_document, document_id)
    return MessageOut(detail="Document queued for reprocessing")


@router.patch("/regions/{region_id}", response_model=RegionOut)
def update_region(region_id: str, payload: RegionUpdate, db: Session = Depends(get_db)):
    region = db.scalar(
        select(Region).options(selectinload(Region.page).selectinload(Page.document)).where(Region.id == region_id)
    )
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")
    before = region.display_text
    region.verified_text = payload.verified_text
    db.add(Correction(region_id=region.id, before_text=before, after_text=payload.verified_text))
    # Patterns always compare immutable OCR evidence with the human-approved value.
    remember_correction(db, region.raw_ocr, payload.verified_text, region.page.document.document_family)
    remaining = db.scalar(
        select(func.count(Region.id))
        .join(Page)
        .where(Page.document_id == region.page.document_id, Region.verified_text.is_(None))
    ) or 0
    if remaining == 0:
        region.page.document.status = "verified"
    db.commit()
    db.refresh(region)
    return region


@router.get("/regions/{region_id}/history", response_model=list[CorrectionHistoryOut])
def region_history(region_id: str, db: Session = Depends(get_db)):
    if not db.get(Region, region_id):
        raise HTTPException(status_code=404, detail="Region not found")
    return db.scalars(select(Correction).where(Correction.region_id == region_id).order_by(Correction.created_at.desc())).all()


@router.get("/regions/{region_id}/ocr-evidence", response_model=list[OCREvidenceOut])
def region_ocr_evidence(region_id: str, db: Session = Depends(get_db)):
    if not db.get(Region, region_id):
        raise HTTPException(status_code=404, detail="Region not found")
    return db.scalars(
        select(OCREvidence).where(OCREvidence.region_id == region_id).order_by(OCREvidence.created_at)
    ).all()


@router.post("/regions/{region_id}/suggest", response_model=RegionOut)
def suggest_region(region_id: str, db: Session = Depends(get_db)):
    region = db.scalar(
        select(Region).options(selectinload(Region.page).selectinload(Page.document)).where(Region.id == region_id)
    )
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")
    region.suggested_text = suggest_corrections(
        db, region.raw_ocr, region.page.document.document_family, region.confidence
    )
    db.commit()
    db.refresh(region)
    return region


@router.get("/regions/{region_id}/crop")
def get_region_crop(region_id: str, db: Session = Depends(get_db)):
    region = db.scalar(select(Region).options(selectinload(Region.page)).where(Region.id == region_id))
    if not region:
        raise HTTPException(status_code=404, detail="Region not found")
    return FileResponse(crop_region(region), media_type="image/png", filename=f"region-{region_id}.png")


@router.get("/documents/{document_id}/export.txt")
def export_text(document_id: str, db: Session = Depends(get_db)):
    document = db.scalar(
        select(Document)
        .options(selectinload(Document.pages).selectinload(Page.regions))
        .where(Document.id == document_id)
    )
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return PlainTextResponse(
        build_text_export(document),
        headers={"Content-Disposition": f'attachment; filename="{document.id}.txt"'},
    )


@router.get("/documents/{document_id}/export.json")
def export_json(document_id: str, db: Session = Depends(get_db)):
    document = db.scalar(
        select(Document)
        .options(selectinload(Document.pages).selectinload(Page.regions).selectinload(Region.ocr_evidence))
        .where(Document.id == document_id)
    )
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    payload = build_json_export(document)
    return PlainTextResponse(
        json.dumps(payload, ensure_ascii=False, indent=2),
        media_type="application/json",
        headers={"Content-Disposition": f'attachment; filename="{document.id}.json"'},
    )


@router.get("/documents/{document_id}/processing-metrics")
def processing_metrics(document_id: str, db: Session = Depends(get_db)):
    if not db.get(Document, document_id):
        raise HTTPException(status_code=404, detail="Document not found")
    run = db.scalar(
        select(ProcessingRun)
        .where(ProcessingRun.document_id == document_id)
        .order_by(ProcessingRun.started_at.desc())
        .limit(1)
    )
    if not run:
        raise HTTPException(status_code=404, detail="No processing run found")
    path = settings.storage_dir / "metrics" / document_id / f"{run.id}.json"
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Metrics are not available for this run")
    return json.loads(path.read_text(encoding="utf-8"))


@router.get("/documents/{document_id}/training-data.json")
def export_training_data(document_id: str, db: Session = Depends(get_db)):
    document = get_document_with_content(db, document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return build_training_export(document)


@router.get("/correction-patterns")
def list_correction_patterns(db: Session = Depends(get_db)):
    patterns = db.scalars(select(CorrectionPattern).order_by(CorrectionPattern.frequency.desc())).all()
    return [
        {
            "id": pattern.id,
            "wrong_form": pattern.wrong_form,
            "correct_form": pattern.correct_form,
            "frequency": pattern.frequency,
            "document_family": pattern.document_family,
        }
        for pattern in patterns
    ]
