from __future__ import annotations

from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

import cv2
import fitz
import numpy as np
import pytesseract
from PIL import Image
from pytesseract import Output
from sqlalchemy import delete, select

from app.core.config import settings
from app.db.session import SessionLocal
from app.models import Document, Page, ProcessingRun, Region
from app.services.corrections import suggest_corrections


def _deskew(gray: np.ndarray) -> np.ndarray:
    coords = np.column_stack(np.where(gray < 180))
    if len(coords) < 100:
        return gray
    angle = cv2.minAreaRect(coords[:, ::-1].astype(np.float32))[-1]
    angle = -(90 + angle) if angle < -45 else -angle
    if abs(angle) < 0.15 or abs(angle) > 5:
        return gray
    height, width = gray.shape
    matrix = cv2.getRotationMatrix2D((width / 2, height / 2), angle, 1.0)
    return cv2.warpAffine(gray, matrix, (width, height), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)


def preprocess_page(source_path: Path, destination_path: Path) -> np.ndarray:
    image = cv2.imread(str(source_path))
    if image is None:
        raise ValueError(f"Could not read rendered page: {source_path}")
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    gray = cv2.fastNlMeansDenoising(gray, None, 7, 7, 21)
    gray = cv2.createCLAHE(clipLimit=1.7, tileGridSize=(8, 8)).apply(gray)
    gray = _deskew(gray)
    # Otsu keeps fine typewriter strokes more consistently than aggressive thresholding.
    _, processed = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    destination_path.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(destination_path), processed)
    return processed


def detect_table_boxes(gray: np.ndarray) -> list[tuple[int, int, int, int]]:
    inverse = cv2.threshold(gray, 180, 255, cv2.THRESH_BINARY_INV)[1]
    horizontal_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (max(30, gray.shape[1] // 20), 1))
    vertical_kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (1, max(30, gray.shape[0] // 30)))
    horizontal = cv2.morphologyEx(inverse, cv2.MORPH_OPEN, horizontal_kernel)
    vertical = cv2.morphologyEx(inverse, cv2.MORPH_OPEN, vertical_kernel)
    mask = cv2.add(horizontal, vertical)
    mask = cv2.dilate(mask, np.ones((5, 5), np.uint8), iterations=2)
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    boxes: list[tuple[int, int, int, int]] = []
    page_area = gray.shape[0] * gray.shape[1]
    for contour in contours:
        x, y, width, height = cv2.boundingRect(contour)
        area = width * height
        if area > page_area * 0.015 and width > gray.shape[1] * 0.25 and height > 45:
            boxes.append((x, y, width, height))
    return boxes


def _is_in_table(box: tuple[int, int, int, int], tables: list[tuple[int, int, int, int]]) -> bool:
    x, y, width, height = box
    center_x, center_y = x + width / 2, y + height / 2
    return any(tx <= center_x <= tx + tw and ty <= center_y <= ty + th for tx, ty, tw, th in tables)


def ocr_regions(image_path: Path, table_boxes: list[tuple[int, int, int, int]]) -> list[dict]:
    try:
        data = pytesseract.image_to_data(
            Image.open(image_path),
            lang=settings.ocr_language,
            config="--oem 1 --psm 6",
            output_type=Output.DICT,
        )
    except pytesseract.TesseractNotFoundError as exc:
        raise RuntimeError("Tesseract is not installed or not on PATH") from exc
    except pytesseract.TesseractError as exc:
        raise RuntimeError(f"Tesseract OCR failed; confirm language data '{settings.ocr_language}' is installed: {exc}") from exc

    grouped: dict[tuple[int, int, int], list[int]] = defaultdict(list)
    for index, text in enumerate(data["text"]):
        if text and text.strip():
            grouped[(data["block_num"][index], data["par_num"][index], data["line_num"][index])].append(index)

    regions: list[dict] = []
    for reading_order, (_, indexes) in enumerate(grouped.items()):
        words = [data["text"][index].strip() for index in indexes]
        confidences = [float(data["conf"][index]) for index in indexes if float(data["conf"][index]) >= 0]
        left = min(data["left"][index] for index in indexes)
        top = min(data["top"][index] for index in indexes)
        right = max(data["left"][index] + data["width"][index] for index in indexes)
        bottom = max(data["top"][index] + data["height"][index] for index in indexes)
        box = (left, top, right - left, bottom - top)
        regions.append(
            {
                "region_type": "table" if _is_in_table(box, table_boxes) else "paragraph",
                "x": box[0],
                "y": box[1],
                "width": box[2],
                "height": box[3],
                "reading_order": reading_order,
                "raw_ocr": " ".join(words),
                "confidence": round((sum(confidences) / len(confidences)) / 100, 4) if confidences else 0.0,
                "ocr_engine": f"tesseract-{settings.ocr_language}",
            }
        )

    # Collapse OCR lines within each ruled zone into one evidence-preserving table
    # region whose crop covers the full table, including cells OCR may have missed.
    paragraphs = [region for region in regions if region["region_type"] != "table"]
    table_regions: list[dict] = []
    for table_box in table_boxes:
        matching = [
            region
            for region in regions
            if region["region_type"] == "table" and _is_in_table(
                (region["x"], region["y"], region["width"], region["height"]), [table_box]
            )
        ]
        confidence = sum(item["confidence"] for item in matching) / len(matching) if matching else 0.0
        table_regions.append(
            {
                "region_type": "table",
                "x": table_box[0],
                "y": table_box[1],
                "width": table_box[2],
                "height": table_box[3],
                "reading_order": 0,
                "raw_ocr": "\n".join(item["raw_ocr"] for item in matching),
                "confidence": round(confidence, 4),
                "ocr_engine": f"tesseract-{settings.ocr_language}",
            }
        )
    combined = sorted(paragraphs + table_regions, key=lambda item: (item["y"], item["x"]))
    for reading_order, item in enumerate(combined):
        item["reading_order"] = reading_order
    return combined


def retry_document(document_id: str) -> None:
    process_document(document_id)


def process_document(document_id: str) -> None:
    db = SessionLocal()
    run: ProcessingRun | None = None
    try:
        document = db.get(Document, document_id)
        if not document:
            return
        document.status = "processing"
        run = ProcessingRun(document_id=document.id, engine=f"tesseract-{settings.ocr_language}")
        db.add(run)
        db.commit()

        source = Path(document.original_path)
        pdf = fitz.open(source)
        document.page_count = len(pdf)
        page_dir = settings.storage_dir / "pages" / document.id
        processed_dir = settings.storage_dir / "processed" / document.id
        page_dir.mkdir(parents=True, exist_ok=True)
        processed_dir.mkdir(parents=True, exist_ok=True)

        existing_pages = {page.page_number: page for page in db.scalars(select(Page).where(Page.document_id == document.id))}
        page_errors: list[str] = []
        ready_count = 0
        for page_index, pdf_page in enumerate(pdf):
            page_number = page_index + 1
            image_path = page_dir / f"page_{page_number:04d}.png"
            processed_path = processed_dir / f"page_{page_number:04d}.png"
            matrix = fitz.Matrix(settings.ocr_dpi / 72, settings.ocr_dpi / 72)
            pixmap = pdf_page.get_pixmap(matrix=matrix, alpha=False)
            pixmap.save(image_path)

            page = existing_pages.get(page_number)
            if page is None:
                page = Page(
                    document_id=document.id,
                    page_number=page_number,
                    image_path=str(image_path),
                    width=pixmap.width,
                    height=pixmap.height,
                    status="processing",
                )
                db.add(page)
                db.flush()
            else:
                page.image_path = str(image_path)
                page.width = pixmap.width
                page.height = pixmap.height
                page.status = "processing"
                db.execute(delete(Region).where(Region.page_id == page.id))
            db.commit()

            try:
                processed = preprocess_page(image_path, processed_path)
                tables = detect_table_boxes(processed)
                extracted = ocr_regions(processed_path, tables)
                for item in extracted:
                    raw_text = item["raw_ocr"]
                    suggestion = suggest_corrections(db, raw_text, document.document_family, item["confidence"])
                    db.add(Region(page_id=page.id, suggested_text=suggestion, **item))
                if not extracted:
                    db.add(
                        Region(
                            page_id=page.id,
                            region_type="unknown",
                            x=0,
                            y=0,
                            width=page.width,
                            height=min(page.height, 120),
                            reading_order=0,
                            raw_ocr="",
                            confidence=0.0,
                            ocr_engine=f"tesseract-{settings.ocr_language}",
                        )
                    )
                page.status = "ready"
            except Exception as page_error:
                page.status = "failed"
                page_errors.append(f"Page {page_number}: {page_error}")
                db.commit()
                continue
            db.commit()
            ready_count += 1

        document.status = "review_ready" if ready_count else "failed"
        run.status = "completed_with_errors" if page_errors and ready_count else ("failed" if page_errors else "completed")
        run.error_message = "\n".join(page_errors)[:4000] if page_errors else None
        run.finished_at = datetime.now(timezone.utc)
        db.commit()
    except Exception as exc:
        db.rollback()
        document = db.get(Document, document_id)
        if document:
            document.status = "failed"
        if run:
            run.status = "failed"
            run.error_message = str(exc)[:4000]
            run.finished_at = datetime.now(timezone.utc)
        db.commit()
    finally:
        db.close()


def crop_region(region: Region) -> Path:
    page = region.page
    source = Path(page.image_path)
    destination = settings.storage_dir / "crops" / f"{region.id}.png"
    if not destination.exists():
        image = Image.open(source)
        pad = 12
        bounds = (
            max(0, region.x - pad),
            max(0, region.y - pad),
            min(page.width, region.x + region.width + pad),
            min(page.height, region.y + region.height + pad),
        )
        image.crop(bounds).save(destination)
    return destination
