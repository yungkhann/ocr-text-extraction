from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.models import Document, Page, Region


def get_document_with_content(db: Session, document_id: str) -> Document | None:
    return db.scalar(
        select(Document)
        .where(Document.id == document_id)
        .options(selectinload(Document.pages).selectinload(Page.regions))
    )


def export_text(document: Document) -> str:
    chunks: list[str] = []
    for page in sorted(document.pages, key=lambda item: item.page_number):
        chunks.append(f"--- PAGE {page.page_number} ---")
        regions = sorted(page.regions, key=lambda item: item.reading_order)
        chunks.append("\n".join(region.display_text for region in regions if region.display_text.strip()))
    return "\n\n".join(chunks).rstrip() + "\n"


def export_json(document: Document) -> dict:
    return {
        "document": {"id": document.id, "filename": document.filename},
        "pages": [
            {
                "page_number": page.page_number,
                "regions": [
                    {
                        "id": region.id,
                        "bbox": [region.x, region.y, region.width, region.height],
                        "type": region.region_type,
                        "confidence": region.confidence,
                        "raw_ocr": region.raw_ocr,
                        "suggested_text": region.suggested_text,
                        "verified_text": region.verified_text,
                        "ocr_engine": region.ocr_engine,
                        "ocr_evidence": [
                            {
                                "engine": evidence.engine,
                                "raw_ocr": evidence.raw_ocr,
                                "confidence": evidence.confidence,
                                "similarity": evidence.similarity,
                            }
                            for evidence in region.ocr_evidence
                        ],
                    }
                    for region in sorted(page.regions, key=lambda item: item.reading_order)
                ],
            }
            for page in sorted(document.pages, key=lambda item: item.page_number)
        ],
    }


def export_training_data(document: Document) -> list[dict]:
    return [
        {
            "page_id": page.id,
            "region_id": region.id,
            "image_path": page.image_path,
            "bbox": [region.x, region.y, region.width, region.height],
            "raw_ocr": region.raw_ocr,
            "verified_text": region.verified_text,
        }
        for page in sorted(document.pages, key=lambda item: item.page_number)
        for region in sorted(page.regions, key=lambda item: item.reading_order)
        if region.verified_text is not None
    ]
